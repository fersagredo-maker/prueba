import { FOOD_DATABASE, QUANTITY_WORDS, type FoodItem } from '../data/foods'
import type { NutritionLogEntry } from '../types'

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .trim()
}

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

interface RawMatch {
  item: FoodItem
  start: number
  end: number
}

function findAllMatches(normalizedText: string): RawMatch[] {
  const matches: RawMatch[] = []
  for (const item of FOOD_DATABASE) {
    for (const keyword of item.keywords) {
      const keywordNormalized = normalize(keyword)
      const regex = new RegExp(`\\b${escapeRegExp(keywordNormalized)}\\b`, 'g')
      let match: RegExpExecArray | null
      while ((match = regex.exec(normalizedText)) !== null) {
        matches.push({ item, start: match.index, end: match.index + match[0].length })
      }
    }
  }
  // Prioriza coincidencias más largas y específicas primero.
  matches.sort((a, b) => b.end - b.start - (a.end - a.start))

  const selected: RawMatch[] = []
  for (const candidate of matches) {
    const overlaps = selected.some((s) => candidate.start < s.end && candidate.end > s.start)
    if (!overlaps) selected.push(candidate)
  }
  return selected.sort((a, b) => a.start - b.start)
}

function extractQuantityBefore(normalizedText: string, matchStart: number): number {
  const windowStart = Math.max(0, matchStart - 25)
  const before = normalizedText.slice(windowStart, matchStart)
  // Corta en el separador de items más cercano (coma, "y", "+", ";") para no
  // arrastrar la cantidad de un alimento anterior.
  const segments = before.split(/,|;|\+|\by\b|\bcon\b/i)
  const localSegment = segments[segments.length - 1]

  const numberMatch = localSegment.match(/(\d+(?:[.,]\d+)?)\s*(?:x)?\D*$/)
  if (numberMatch) {
    const value = parseFloat(numberMatch[1].replace(',', '.'))
    if (!Number.isNaN(value) && value > 0 && value < 20) return value
  }

  const words = localSegment.trim().split(/\s+/)
  for (let i = words.length - 1; i >= 0; i -= 1) {
    const word = words[i]
    if (QUANTITY_WORDS[word] !== undefined) return QUANTITY_WORDS[word]
  }
  return 1
}

export interface ParsedNutrition {
  calories: number
  protein: number
  carbs: number
  fat: number
  matchedItems: string[]
  unmatchedText: string[]
}

export function parseFreeTextMeal(text: string): ParsedNutrition {
  const normalizedText = normalize(text)
  const matches = findAllMatches(normalizedText)

  const result: ParsedNutrition = {
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
    matchedItems: [],
    unmatchedText: [],
  }

  for (const match of matches) {
    const qty = extractQuantityBefore(normalizedText, match.start)
    const { item } = match
    result.calories += item.calories * qty
    result.protein += item.protein * qty
    result.carbs += item.carbs * qty
    result.fat += item.fat * qty
    result.matchedItems.push(qty === 1 ? item.label : `${item.label} x${qty % 1 === 0 ? qty : qty.toFixed(1)}`)
  }

  if (matches.length === 0 && text.trim()) {
    result.unmatchedText.push(text.trim())
  }

  result.calories = Math.round(result.calories)
  result.protein = Math.round(result.protein)
  result.carbs = Math.round(result.carbs)
  result.fat = Math.round(result.fat)

  return result
}

interface Targets {
  calories: number
  protein: number
  carbs: number
  fat: number
}

export function buildFeedback(
  parsed: ParsedNutrition,
  targets: Targets
): { feedback: string; compliance: NutritionLogEntry['compliance'] } {
  if (parsed.matchedItems.length === 0) {
    return {
      feedback:
        'No logré reconocer alimentos en tu descripción. Intenta ser más específico, por ejemplo: "2 presas de pollo, arroz, ensalada y una palta".',
      compliance: 'under',
    }
  }

  const calorieRatio = parsed.calories / targets.calories
  const proteinRatio = parsed.protein / targets.protein
  const carbRatio = targets.carbs > 0 ? parsed.carbs / targets.carbs : 1
  const fatRatio = targets.fat > 0 ? parsed.fat / targets.fat : 1

  const notes: string[] = []
  let compliance: NutritionLogEntry['compliance'] = 'good'

  if (calorieRatio > 1.15) {
    notes.push(
      `Te pasaste en calorías (${parsed.calories} kcal vs ${targets.calories} kcal sugeridas). Para la próxima, reduce porciones de frituras, pan o bebidas azucaradas.`
    )
    compliance = 'over'
  } else if (calorieRatio < 0.7) {
    notes.push(
      `Te quedaste corto en calorías (${parsed.calories} kcal vs ${targets.calories} kcal sugeridas). Agrega una porción extra de carbohidratos o una fuente de grasas saludables como palta o frutos secos.`
    )
    compliance = 'under'
  } else {
    notes.push(`Buen ajuste calórico: ${parsed.calories} kcal de ${targets.calories} kcal sugeridas.`)
  }

  if (proteinRatio < 0.8) {
    notes.push(
      `Te faltó proteína (${parsed.protein}g de ${targets.protein}g). Suma pollo, pescado, huevo, legumbres o un batido de proteína.`
    )
    if (compliance === 'good') compliance = 'under'
  } else if (proteinRatio > 1.3) {
    notes.push(`Vas muy bien en proteína (${parsed.protein}g de ${targets.protein}g), ¡sigue así!`)
  } else {
    notes.push(`Proteína en buen nivel: ${parsed.protein}g de ${targets.protein}g.`)
  }

  if (carbRatio > 1.3) {
    notes.push(`Los carbohidratos quedaron altos (${parsed.carbs}g de ${targets.carbs}g).`)
  }
  if (fatRatio > 1.3) {
    notes.push(`Las grasas quedaron altas (${parsed.fat}g de ${targets.fat}g), cuidado con frituras y cecinas.`)
  }

  if (parsed.unmatchedText.length > 0) {
    notes.push(
      `No pude identificar bien: "${parsed.unmatchedText.join('; ')}". El cálculo puede estar incompleto.`
    )
  }

  return { feedback: notes.join(' '), compliance }
}
