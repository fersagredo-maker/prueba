import type { NutritionLogEntry, UserProfile, WeeklyPlan } from '../types'

const PROFILE_KEY = 'fitcl_profile'
const PLAN_KEY = 'fitcl_plan'
const LOG_KEY = 'fitcl_nutrition_log'

export function saveProfile(profile: UserProfile) {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile))
}

export function loadProfile(): UserProfile | null {
  const raw = localStorage.getItem(PROFILE_KEY)
  return raw ? (JSON.parse(raw) as UserProfile) : null
}

export function savePlan(plan: WeeklyPlan) {
  localStorage.setItem(PLAN_KEY, JSON.stringify(plan))
}

export function loadPlan(): WeeklyPlan | null {
  const raw = localStorage.getItem(PLAN_KEY)
  return raw ? (JSON.parse(raw) as WeeklyPlan) : null
}

export function loadNutritionLog(): NutritionLogEntry[] {
  const raw = localStorage.getItem(LOG_KEY)
  return raw ? (JSON.parse(raw) as NutritionLogEntry[]) : []
}

export function saveNutritionLog(entries: NutritionLogEntry[]) {
  localStorage.setItem(LOG_KEY, JSON.stringify(entries))
}

export function clearAll() {
  localStorage.removeItem(PROFILE_KEY)
  localStorage.removeItem(PLAN_KEY)
  localStorage.removeItem(LOG_KEY)
}
