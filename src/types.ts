export type Sex = 'male' | 'female'

export type ActivityLevel =
  | 'sedentary'
  | 'light'
  | 'moderate'
  | 'active'
  | 'very_active'

export type Goal = 'lose_weight' | 'gain_muscle' | 'define' | 'maintain'

export type Location = 'gym' | 'home'

export type MuscleGroup =
  | 'chest'
  | 'back'
  | 'shoulders'
  | 'arms'
  | 'legs'
  | 'glutes'
  | 'core'
  | 'full_body'

export interface UserProfile {
  name: string
  age: number
  sex: Sex
  weight: number // kg
  height: number // cm
  activityLevel: ActivityLevel
  goal: Goal
  trainingDaysPerWeek: number
  location: Location
  sessionDuration: number // minutes
  focusAreas: MuscleGroup[]
  restrictions: string
}

export interface Exercise {
  name: string
  sets: number
  reps: string
  rest: string
  notes?: string
}

export interface DayRoutine {
  dayIndex: number // 0 = Monday
  dayName: string
  isRestDay: boolean
  splitLabel: string
  muscleGroups: MuscleGroup[]
  exercises: Exercise[]
  calories: number
  protein: number
  carbs: number
  fat: number
  mealSuggestions: MealSuggestion[]
}

export interface MealSuggestion {
  name: string
  description: string
  calories: number
}

export interface WeeklyPlan {
  generatedAt: string
  bmr: number
  tdee: number
  days: DayRoutine[]
}

export interface NutritionLogEntry {
  id: string
  date: string
  text: string
  calories: number
  protein: number
  carbs: number
  fat: number
  matchedItems: string[]
  unmatchedText: string[]
  feedback: string
  compliance: 'good' | 'over' | 'under'
}
