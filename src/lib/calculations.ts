import type { ActivityLevel, Goal, UserProfile } from '../types'

const ACTIVITY_MULTIPLIERS: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  very_active: 1.9,
}

export function calculateBMR(profile: UserProfile): number {
  const base = 10 * profile.weight + 6.25 * profile.height - 5 * profile.age
  return Math.round(profile.sex === 'male' ? base + 5 : base - 161)
}

export function calculateTDEE(profile: UserProfile, bmr: number): number {
  return Math.round(bmr * ACTIVITY_MULTIPLIERS[profile.activityLevel])
}

interface Macros {
  calories: number
  protein: number
  carbs: number
  fat: number
}

const GOAL_CALORIE_ADJUSTMENT: Record<Goal, number> = {
  lose_weight: -500,
  define: -250,
  gain_muscle: 300,
  maintain: 0,
}

const GOAL_PROTEIN_PER_KG: Record<Goal, number> = {
  lose_weight: 2.0,
  define: 2.2,
  gain_muscle: 2.0,
  maintain: 1.8,
}

export function calculateDailyMacros(
  profile: UserProfile,
  tdee: number,
  dayType: 'training' | 'rest'
): Macros {
  let calories = tdee + GOAL_CALORIE_ADJUSTMENT[profile.goal]
  calories = Math.max(calories, Math.round(tdee * 0.75))

  if (dayType === 'rest') {
    calories = Math.round(calories * 0.95)
  }

  const protein = Math.round(profile.weight * GOAL_PROTEIN_PER_KG[profile.goal])
  const fatCalories = calories * 0.25
  const fat = Math.round(fatCalories / 9)

  let carbCalorieShare = calories - protein * 4 - fatCalories
  if (dayType === 'training') {
    carbCalorieShare *= 1.12
  } else {
    carbCalorieShare *= 0.88
  }
  const carbs = Math.max(Math.round(carbCalorieShare / 4), 50)

  const finalCalories = Math.round(protein * 4 + fat * 9 + carbs * 4)

  return { calories: finalCalories, protein, carbs, fat }
}

export const ACTIVITY_LABELS: Record<ActivityLevel, string> = {
  sedentary: 'Sedentario (trabajo de oficina, poco movimiento)',
  light: 'Actividad ligera (caminatas ocasionales)',
  moderate: 'Actividad moderada (movimiento frecuente)',
  active: 'Activo (trabajo físico o mucho movimiento)',
  very_active: 'Muy activo (trabajo físico intenso + deporte)',
}

export const GOAL_LABELS: Record<Goal, string> = {
  lose_weight: 'Perder peso',
  gain_muscle: 'Ganar masa muscular',
  define: 'Definir musculatura',
  maintain: 'Mantener y mejorar salud general',
}
