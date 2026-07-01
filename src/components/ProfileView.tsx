import Button from './ui/Button'
import Card from './ui/Card'
import { ACTIVITY_LABELS, GOAL_LABELS } from '../lib/calculations'
import { MUSCLE_GROUP_LABELS } from '../data/exercises'
import type { UserProfile, WeeklyPlan } from '../types'

interface ProfileViewProps {
  profile: UserProfile
  plan: WeeklyPlan
  onReset: () => void
}

export default function ProfileView({ profile, plan, onReset }: ProfileViewProps) {
  const trainingDays = plan.days.filter((d) => !d.isRestDay).length

  return (
    <div className="space-y-4">
      <Card>
        <div className="flex items-center gap-3">
          <div className="h-14 w-14 rounded-full bg-brand-500/15 border border-brand-500/30 flex items-center justify-center text-xl font-bold text-brand-400">
            {profile.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="text-lg font-bold text-ink-50">{profile.name}</h2>
            <p className="text-sm text-ink-400">
              {profile.age} años · {profile.weight}kg · {profile.height}cm
            </p>
          </div>
        </div>
      </Card>

      <Card>
        <h3 className="text-sm font-semibold text-ink-200 mb-3">Tu metabolismo</h3>
        <div className="flex gap-2">
          <div className="flex-1 rounded-2xl bg-ink-800/60 py-3 text-center">
            <p className="text-xl font-bold text-brand-400">{plan.bmr}</p>
            <p className="text-[11px] text-ink-400">TMB (kcal/día)</p>
          </div>
          <div className="flex-1 rounded-2xl bg-ink-800/60 py-3 text-center">
            <p className="text-xl font-bold text-accent-400">{plan.tdee}</p>
            <p className="text-[11px] text-ink-400">Gasto total (kcal/día)</p>
          </div>
        </div>
      </Card>

      <Card className="space-y-3">
        <Row label="Objetivo" value={GOAL_LABELS[profile.goal]} />
        <Row label="Actividad diaria" value={ACTIVITY_LABELS[profile.activityLevel]} />
        <Row label="Lugar de entrenamiento" value={profile.location === 'gym' ? 'Gimnasio' : 'Casa'} />
        <Row label="Días de entrenamiento" value={`${trainingDays} días / semana`} />
        <Row label="Duración por sesión" value={`${profile.sessionDuration} minutos`} />
        {profile.focusAreas.length > 0 && (
          <Row
            label="Zonas priorizadas"
            value={profile.focusAreas.map((f) => MUSCLE_GROUP_LABELS[f]).join(', ')}
          />
        )}
        {profile.restrictions && <Row label="Notas" value={profile.restrictions} />}
      </Card>

      <Button variant="secondary" fullWidth onClick={onReset}>
        Rehacer registro y generar nuevo plan
      </Button>
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-ink-500">{label}</p>
      <p className="text-sm text-ink-100 font-medium">{value}</p>
    </div>
  )
}
