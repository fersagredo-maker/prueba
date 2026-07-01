import { EXERCISE_POOL, MUSCLE_GROUP_LABELS } from '../data/exercises'
import { CHILEAN_MEAL_TEMPLATES, REST_DAY_MEAL_TEMPLATES } from '../data/mealSuggestions'
import { calculateBMR, calculateDailyMacros, calculateTDEE } from './calculations'
import type { DayRoutine, Exercise, Goal, MuscleGroup, UserProfile, WeeklyPlan } from '../types'

const DAY_NAMES = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo']

interface SplitDay {
  label: string
  muscleGroups: MuscleGroup[]
}

function getSplitTemplate(days: number): SplitDay[] {
  switch (days) {
    case 1:
      return [{ label: 'Cuerpo completo', muscleGroups: ['full_body', 'core'] }]
    case 2:
      return [
        { label: 'Tren superior', muscleGroups: ['chest', 'back', 'shoulders', 'arms'] },
        { label: 'Tren inferior', muscleGroups: ['legs', 'glutes', 'core'] },
      ]
    case 3:
      return [
        { label: 'Empuje (pecho, hombro, tríceps)', muscleGroups: ['chest', 'shoulders', 'arms'] },
        { label: 'Tirón (espalda, bíceps)', muscleGroups: ['back', 'arms'] },
        { label: 'Piernas y core', muscleGroups: ['legs', 'glutes', 'core'] },
      ]
    case 4:
      return [
        { label: 'Tren superior A', muscleGroups: ['chest', 'back', 'shoulders'] },
        { label: 'Tren inferior A', muscleGroups: ['legs', 'glutes'] },
        { label: 'Tren superior B', muscleGroups: ['back', 'chest', 'arms'] },
        { label: 'Tren inferior B + core', muscleGroups: ['legs', 'glutes', 'core'] },
      ]
    case 5:
      return [
        { label: 'Pecho', muscleGroups: ['chest', 'core'] },
        { label: 'Espalda', muscleGroups: ['back', 'core'] },
        { label: 'Piernas', muscleGroups: ['legs', 'glutes'] },
        { label: 'Hombros y brazos', muscleGroups: ['shoulders', 'arms'] },
        { label: 'Glúteos y core', muscleGroups: ['glutes', 'core'] },
      ]
    case 6:
      return [
        { label: 'Empuje A', muscleGroups: ['chest', 'shoulders', 'arms'] },
        { label: 'Tirón A', muscleGroups: ['back', 'arms'] },
        { label: 'Piernas A', muscleGroups: ['legs', 'glutes'] },
        { label: 'Empuje B', muscleGroups: ['chest', 'shoulders', 'arms'] },
        { label: 'Tirón B', muscleGroups: ['back', 'core'] },
        { label: 'Piernas B + core', muscleGroups: ['legs', 'glutes', 'core'] },
      ]
    default:
      return [
        { label: 'Empuje A', muscleGroups: ['chest', 'shoulders', 'arms'] },
        { label: 'Tirón A', muscleGroups: ['back', 'arms'] },
        { label: 'Piernas A', muscleGroups: ['legs', 'glutes'] },
        { label: 'Empuje B', muscleGroups: ['chest', 'shoulders', 'arms'] },
        { label: 'Tirón B', muscleGroups: ['back', 'core'] },
        { label: 'Piernas B', muscleGroups: ['legs', 'glutes'] },
        { label: 'Cuerpo completo + core', muscleGroups: ['full_body', 'core'] },
      ]
  }
}

// Distribuye días de entrenamiento a lo largo de la semana evitando muchos días seguidos.
function buildSchedule(trainingDays: number): boolean[] {
  const schedule = new Array(7).fill(false)
  if (trainingDays >= 7) return schedule.fill(true)

  const patterns: Record<number, number[]> = {
    1: [1],
    2: [1, 4],
    3: [0, 2, 4],
    4: [0, 1, 3, 4],
    5: [0, 1, 2, 3, 5],
    6: [0, 1, 2, 3, 4, 5],
  }
  const indices = patterns[trainingDays] ?? [0, 1, 2, 3, 4, 5, 6].slice(0, trainingDays)
  indices.forEach((i) => {
    schedule[i] = true
  })
  return schedule
}

interface RepScheme {
  sets: number
  reps: string
  rest: string
}

function getRepScheme(goal: Goal): RepScheme {
  switch (goal) {
    case 'gain_muscle':
      return { sets: 4, reps: '8-12', rest: '90 seg' }
    case 'define':
      return { sets: 3, reps: '12-15', rest: '45-60 seg' }
    case 'lose_weight':
      return { sets: 3, reps: '15-20', rest: '30-45 seg' }
    default:
      return { sets: 3, reps: '10-12', rest: '60 seg' }
  }
}

function pickExercises(
  muscleGroups: MuscleGroup[],
  location: 'gym' | 'home',
  count: number,
  seed: number
): string[] {
  // Intercala ejercicios entre grupos musculares (round-robin) en lugar de concatenar
  // los pools, para que un día como "Tren superior" no termine siendo solo pecho.
  const groupQueues = muscleGroups.map((group) => {
    const list = EXERCISE_POOL[location][group]
    const offset = seed % list.length
    return [...list.slice(offset), ...list.slice(0, offset)]
  })

  const seen = new Set<string>()
  const interleaved: string[] = []
  let index = 0
  while (interleaved.length < groupQueues.flat().length) {
    let addedAny = false
    for (const queue of groupQueues) {
      const candidate = queue[index]
      if (candidate && !seen.has(candidate)) {
        interleaved.push(candidate)
        seen.add(candidate)
        addedAny = true
      }
    }
    index += 1
    if (!addedAny) break
  }

  return interleaved.slice(0, Math.min(count, interleaved.length))
}

function buildExercises(
  muscleGroups: MuscleGroup[],
  profile: UserProfile,
  seed: number,
  focusBonus: MuscleGroup[]
): Exercise[] {
  const scheme = getRepScheme(profile.goal)
  const exerciseCount = Math.max(3, Math.min(8, Math.round(profile.sessionDuration / 10)))
  const names = pickExercises(muscleGroups, profile.location, exerciseCount, seed)

  const exercises: Exercise[] = names.map((name) => ({
    name,
    sets: scheme.sets,
    reps: scheme.reps,
    rest: scheme.rest,
  }))

  const relevantFocus = focusBonus.filter((f) => muscleGroups.includes(f))
  relevantFocus.forEach((group) => {
    const extra = EXERCISE_POOL[profile.location][group].find((ex) => !names.includes(ex))
    if (extra) {
      exercises.push({
        name: extra,
        sets: scheme.sets,
        reps: scheme.reps,
        rest: scheme.rest,
        notes: `Volumen extra por objetivo: ${MUSCLE_GROUP_LABELS[group]}`,
      })
    }
  })

  return exercises
}

export function generateWeeklyPlan(profile: UserProfile): WeeklyPlan {
  const bmr = calculateBMR(profile)
  const tdee = calculateTDEE(profile, bmr)
  const schedule = buildSchedule(profile.trainingDaysPerWeek)
  const splitTemplate = getSplitTemplate(profile.trainingDaysPerWeek)

  let splitPointer = 0
  const days: DayRoutine[] = schedule.map((isTraining, dayIndex) => {
    if (!isTraining) {
      const macros = calculateDailyMacros(profile, tdee, 'rest')
      return {
        dayIndex,
        dayName: DAY_NAMES[dayIndex],
        isRestDay: true,
        splitLabel: 'Descanso',
        muscleGroups: [],
        exercises: [],
        calories: macros.calories,
        protein: macros.protein,
        carbs: macros.carbs,
        fat: macros.fat,
        mealSuggestions: REST_DAY_MEAL_TEMPLATES.map((meal) => ({
          name: meal.name,
          description: meal.description,
          calories: Math.round(macros.calories * meal.shareOfCalories),
        })),
      }
    }

    const split = splitTemplate[splitPointer % splitTemplate.length]
    splitPointer += 1
    const macros = calculateDailyMacros(profile, tdee, 'training')
    const exercises = buildExercises(split.muscleGroups, profile, dayIndex, profile.focusAreas)

    return {
      dayIndex,
      dayName: DAY_NAMES[dayIndex],
      isRestDay: false,
      splitLabel: split.label,
      muscleGroups: split.muscleGroups,
      exercises,
      calories: macros.calories,
      protein: macros.protein,
      carbs: macros.carbs,
      fat: macros.fat,
      mealSuggestions: CHILEAN_MEAL_TEMPLATES.map((meal) => ({
        name: meal.name,
        description: meal.description,
        calories: Math.round(macros.calories * meal.shareOfCalories),
      })),
    }
  })

  return {
    generatedAt: new Date().toISOString(),
    bmr,
    tdee,
    days,
  }
}
