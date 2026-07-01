import { useEffect, useMemo, useState } from 'react'
import Onboarding from './components/Onboarding'
import WeeklyPlanView from './components/WeeklyPlan'
import NutritionChecker from './components/NutritionChecker'
import ProfileView from './components/ProfileView'
import { generateWeeklyPlan } from './lib/planGenerator'
import { clearAll, loadPlan, loadProfile, savePlan, saveProfile } from './lib/storage'
import type { UserProfile, WeeklyPlan } from './types'

type Tab = 'plan' | 'nutrition' | 'profile'

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: 'plan', label: 'Plan', icon: '📅' },
  { id: 'nutrition', label: 'Nutrición', icon: '🍽️' },
  { id: 'profile', label: 'Perfil', icon: '👤' },
]

export default function App() {
  const [profile, setProfile] = useState<UserProfile | null>(() => loadProfile())
  const [plan, setPlan] = useState<WeeklyPlan | null>(() => loadPlan())
  const [tab, setTab] = useState<Tab>('plan')

  useEffect(() => {
    if (profile && !plan) {
      const newPlan = generateWeeklyPlan(profile)
      setPlan(newPlan)
      savePlan(newPlan)
    }
  }, [profile, plan])

  const todayIndex = (new Date().getDay() + 6) % 7
  const todayTargets = useMemo(() => plan?.days[todayIndex] ?? plan?.days[0], [plan, todayIndex])

  const handleOnboardingComplete = (newProfile: UserProfile) => {
    const newPlan = generateWeeklyPlan(newProfile)
    setProfile(newProfile)
    setPlan(newPlan)
    saveProfile(newProfile)
    savePlan(newPlan)
  }

  const handleReset = () => {
    clearAll()
    setProfile(null)
    setPlan(null)
    setTab('plan')
  }

  if (!profile || !plan || !todayTargets) {
    return <Onboarding onComplete={handleOnboardingComplete} />
  }

  return (
    <div className="min-h-dvh bg-ink-950 flex flex-col">
      <header className="sticky top-0 z-10 bg-ink-950/90 backdrop-blur-sm border-b border-ink-800 px-5 pt-6 pb-4">
        <p className="text-xs text-ink-500 font-medium uppercase tracking-wide">
          {new Date().toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric', month: 'long' })}
        </p>
        <h1 className="text-xl font-bold text-ink-50 mt-0.5">
          Hola, {profile.name.split(' ')[0]} 👋
        </h1>
      </header>

      <main className="flex-1 overflow-y-auto px-5 py-4 pb-28">
        {tab === 'plan' && <WeeklyPlanView plan={plan} />}
        {tab === 'nutrition' && <NutritionChecker todayTargets={todayTargets} />}
        {tab === 'profile' && <ProfileView profile={profile} plan={plan} onReset={handleReset} />}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 z-20 bg-ink-900/95 backdrop-blur-sm border-t border-ink-800 safe-bottom">
        <div className="max-w-md mx-auto flex justify-around px-2 py-2">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex flex-col items-center gap-0.5 rounded-2xl px-6 py-2 transition-colors ${
                tab === t.id ? 'text-brand-400' : 'text-ink-500'
              }`}
            >
              <span className="text-xl leading-none">{t.icon}</span>
              <span className="text-[11px] font-medium">{t.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  )
}
