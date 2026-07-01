import { useState } from 'react'
import Button from './ui/Button'
import Card from './ui/Card'
import MacroBar from './ui/MacroBar'
import { parseFreeTextMeal, buildFeedback } from '../lib/nutritionParser'
import { loadNutritionLog, saveNutritionLog } from '../lib/storage'
import type { DayRoutine, NutritionLogEntry } from '../types'

interface NutritionCheckerProps {
  todayTargets: DayRoutine
}

const COMPLIANCE_STYLES: Record<NutritionLogEntry['compliance'], string> = {
  good: 'bg-brand-500/15 text-brand-300 border-brand-500/30',
  over: 'bg-red-500/15 text-red-300 border-red-500/30',
  under: 'bg-accent-500/15 text-accent-300 border-accent-500/30',
}

const COMPLIANCE_LABELS: Record<NutritionLogEntry['compliance'], string> = {
  good: 'En línea con tu meta',
  over: 'Excediste tu meta',
  under: 'Bajo tu meta',
}

export default function NutritionChecker({ todayTargets }: NutritionCheckerProps) {
  const [text, setText] = useState('')
  const [log, setLog] = useState<NutritionLogEntry[]>(() => loadNutritionLog())
  const [lastEntry, setLastEntry] = useState<NutritionLogEntry | null>(log[0] ?? null)

  const handleAnalyze = () => {
    if (!text.trim()) return
    const parsed = parseFreeTextMeal(text)
    const { feedback, compliance } = buildFeedback(parsed, {
      calories: todayTargets.calories,
      protein: todayTargets.protein,
      carbs: todayTargets.carbs,
      fat: todayTargets.fat,
    })

    const entry: NutritionLogEntry = {
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      text,
      ...parsed,
      feedback,
      compliance,
    }

    const nextLog = [entry, ...log].slice(0, 20)
    setLog(nextLog)
    saveNutritionLog(nextLog)
    setLastEntry(entry)
    setText('')
  }

  return (
    <div className="space-y-4">
      <Card>
        <h2 className="text-base font-bold text-ink-50 mb-1">Verificador nutricional</h2>
        <p className="text-xs text-ink-400 mb-3">
          Escribe libremente lo que comiste hoy y calculamos calorías, proteínas, carbohidratos y grasas.
        </p>
        <textarea
          className="input-field min-h-24 resize-none"
          placeholder="Ej: dos presas de pollo con arroz, ensalada y una palta, más un yogurt de colación"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <Button fullWidth className="mt-3" onClick={handleAnalyze} disabled={!text.trim()}>
          Analizar comida
        </Button>
      </Card>

      {lastEntry && (
        <Card className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-ink-100">Resultado</h3>
            <span
              className={`text-[11px] font-medium px-2.5 py-1 rounded-full border ${COMPLIANCE_STYLES[lastEntry.compliance]}`}
            >
              {COMPLIANCE_LABELS[lastEntry.compliance]}
            </span>
          </div>

          {lastEntry.matchedItems.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {lastEntry.matchedItems.map((item, i) => (
                <span
                  key={i}
                  className="text-[11px] bg-ink-800 text-ink-300 px-2.5 py-1 rounded-full"
                >
                  {item}
                </span>
              ))}
            </div>
          )}

          <div className="space-y-2.5">
            <MacroBar
              label="Calorías"
              value={lastEntry.calories}
              target={todayTargets.calories}
              unit=" kcal"
              color="#1fb872"
            />
            <MacroBar label="Proteína" value={lastEntry.protein} target={todayTargets.protein} color="#46d38c" />
            <MacroBar label="Carbohidratos" value={lastEntry.carbs} target={todayTargets.carbs} color="#ff9f4a" />
            <MacroBar label="Grasas" value={lastEntry.fat} target={todayTargets.fat} color="#60a5fa" />
          </div>

          <p className="text-sm text-ink-300 leading-relaxed">{lastEntry.feedback}</p>
        </Card>
      )}

      {log.length > 1 && (
        <Card>
          <h3 className="text-sm font-semibold text-ink-100 mb-2.5">Historial reciente</h3>
          <div className="space-y-2">
            {log.slice(1).map((entry) => (
              <div key={entry.id} className="rounded-xl bg-ink-800/60 px-3 py-2.5">
                <div className="flex items-center justify-between">
                  <p className="text-xs text-ink-400">
                    {new Date(entry.date).toLocaleString('es-CL', {
                      day: '2-digit',
                      month: '2-digit',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full border ${COMPLIANCE_STYLES[entry.compliance]}`}>
                    {entry.calories} kcal
                  </span>
                </div>
                <p className="text-xs text-ink-300 mt-1 line-clamp-2">{entry.text}</p>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}
