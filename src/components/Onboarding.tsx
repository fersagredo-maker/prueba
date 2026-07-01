import { useState, type ReactNode } from 'react'
import Button from './ui/Button'
import Card from './ui/Card'
import { ACTIVITY_LABELS, GOAL_LABELS } from '../lib/calculations'
import { MUSCLE_GROUP_LABELS } from '../data/exercises'
import type { ActivityLevel, Goal, Location, MuscleGroup, Sex, UserProfile } from '../types'

interface OnboardingProps {
  onComplete: (profile: UserProfile) => void
}

type Draft = Partial<UserProfile>

const STEPS = ['Sobre ti', 'Actividad diaria', 'Tu objetivo', 'Entrenamiento', 'Zona a trabajar', 'Detalles finales']

function OptionGrid<T extends string | number>({
  options,
  value,
  onChange,
  columns = 1,
}: {
  options: { value: T; label: string; hint?: string }[]
  value: T | undefined
  onChange: (v: T) => void
  columns?: number
}) {
  return (
    <div className={`grid gap-2.5 ${columns === 2 ? 'grid-cols-2' : 'grid-cols-1'}`}>
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          onClick={() => onChange(opt.value)}
          className={`text-left rounded-2xl border px-4 py-3 transition-all ${
            value === opt.value
              ? 'border-brand-400 bg-brand-500/10 text-ink-50'
              : 'border-ink-800 bg-ink-900/60 text-ink-300 hover:border-ink-600'
          }`}
        >
          <div className="font-medium text-sm">{opt.label}</div>
          {opt.hint && <div className="text-xs text-ink-400 mt-0.5">{opt.hint}</div>}
        </button>
      ))}
    </div>
  )
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(0)
  const [draft, setDraft] = useState<Draft>({
    sex: 'male',
    activityLevel: 'moderate',
    goal: 'gain_muscle',
    trainingDaysPerWeek: 3,
    location: 'gym',
    sessionDuration: 60,
    focusAreas: [],
    restrictions: '',
  })

  const update = (patch: Partial<UserProfile>) => setDraft((d) => ({ ...d, ...patch }))

  const canAdvance = (): boolean => {
    switch (step) {
      case 0:
        return Boolean(draft.name && draft.age && draft.weight && draft.height && draft.sex)
      case 1:
        return Boolean(draft.activityLevel)
      case 2:
        return Boolean(draft.goal)
      case 3:
        return Boolean(draft.trainingDaysPerWeek && draft.location && draft.sessionDuration)
      case 4:
        return true
      default:
        return true
    }
  }

  const handleNext = () => {
    if (step < STEPS.length - 1) {
      setStep(step + 1)
    } else {
      onComplete(draft as UserProfile)
    }
  }

  const toggleFocus = (group: MuscleGroup) => {
    const current = draft.focusAreas ?? []
    const next = current.includes(group) ? current.filter((g) => g !== group) : [...current, group]
    update({ focusAreas: next })
  }

  return (
    <div className="min-h-dvh flex flex-col bg-ink-950 px-5 pt-8 pb-6">
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          {STEPS.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 flex-1 rounded-full transition-colors ${
                i <= step ? 'bg-brand-500' : 'bg-ink-800'
              }`}
            />
          ))}
        </div>
        <p className="text-xs text-ink-400 uppercase tracking-wide font-medium">
          Paso {step + 1} de {STEPS.length}
        </p>
        <h1 className="text-2xl font-bold text-ink-50 mt-1">{STEPS[step]}</h1>
      </div>

      <div className="flex-1 overflow-y-auto pb-4">
        {step === 0 && (
          <Card className="space-y-4">
            <Field label="¿Cómo te llamas?">
              <input
                className="input-field"
                value={draft.name ?? ''}
                onChange={(e) => update({ name: e.target.value })}
                placeholder="Tu nombre"
              />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Edad">
                <input
                  type="number"
                  className="input-field"
                  value={draft.age ?? ''}
                  onChange={(e) => update({ age: Number(e.target.value) })}
                  placeholder="25"
                />
              </Field>
              <Field label="Sexo">
                <select
                  className="input-field"
                  value={draft.sex}
                  onChange={(e) => update({ sex: e.target.value as Sex })}
                >
                  <option value="male">Hombre</option>
                  <option value="female">Mujer</option>
                </select>
              </Field>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Peso (kg)">
                <input
                  type="number"
                  className="input-field"
                  value={draft.weight ?? ''}
                  onChange={(e) => update({ weight: Number(e.target.value) })}
                  placeholder="70"
                />
              </Field>
              <Field label="Altura (cm)">
                <input
                  type="number"
                  className="input-field"
                  value={draft.height ?? ''}
                  onChange={(e) => update({ height: Number(e.target.value) })}
                  placeholder="170"
                />
              </Field>
            </div>
          </Card>
        )}

        {step === 1 && (
          <Card>
            <OptionGrid
              value={draft.activityLevel}
              onChange={(v: ActivityLevel) => update({ activityLevel: v })}
              options={(Object.keys(ACTIVITY_LABELS) as ActivityLevel[]).map((k) => ({
                value: k,
                label: ACTIVITY_LABELS[k],
              }))}
            />
          </Card>
        )}

        {step === 2 && (
          <Card>
            <OptionGrid
              value={draft.goal}
              onChange={(v: Goal) => update({ goal: v })}
              options={(Object.keys(GOAL_LABELS) as Goal[]).map((k) => ({
                value: k,
                label: GOAL_LABELS[k],
              }))}
            />
          </Card>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <Card>
              <p className="text-sm font-medium text-ink-200 mb-2.5">¿Dónde entrenas?</p>
              <OptionGrid
                columns={2}
                value={draft.location}
                onChange={(v: Location) => update({ location: v })}
                options={[
                  { value: 'gym', label: 'Gimnasio' },
                  { value: 'home', label: 'Casa' },
                ]}
              />
            </Card>
            <Card>
              <p className="text-sm font-medium text-ink-200 mb-2.5">¿Cuántos días a la semana?</p>
              <div className="grid grid-cols-7 gap-1.5">
                {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => update({ trainingDaysPerWeek: n })}
                    className={`aspect-square rounded-xl text-sm font-semibold transition-all ${
                      draft.trainingDaysPerWeek === n
                        ? 'bg-brand-500 text-ink-950'
                        : 'bg-ink-800 text-ink-300'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </Card>
            <Card>
              <p className="text-sm font-medium text-ink-200 mb-2.5">¿Cuánto tiempo tienes por sesión?</p>
              <OptionGrid
                columns={2}
                value={draft.sessionDuration}
                onChange={(v: number) => update({ sessionDuration: v })}
                options={[
                  { value: 30, label: '30 min' },
                  { value: 45, label: '45 min' },
                  { value: 60, label: '60 min' },
                  { value: 90, label: '90 min' },
                ]}
              />
            </Card>
          </div>
        )}

        {step === 4 && (
          <Card>
            <p className="text-sm text-ink-400 mb-3">
              Elige las zonas que quieres priorizar (opcional). Les daremos volumen extra en tu rutina.
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {(Object.keys(MUSCLE_GROUP_LABELS) as MuscleGroup[])
                .filter((g) => g !== 'full_body')
                .map((group) => (
                  <button
                    key={group}
                    type="button"
                    onClick={() => toggleFocus(group)}
                    className={`rounded-2xl border px-3 py-3 text-sm font-medium transition-all ${
                      draft.focusAreas?.includes(group)
                        ? 'border-accent-500 bg-accent-500/10 text-ink-50'
                        : 'border-ink-800 bg-ink-900/60 text-ink-300'
                    }`}
                  >
                    {MUSCLE_GROUP_LABELS[group]}
                  </button>
                ))}
            </div>
          </Card>
        )}

        {step === 5 && (
          <Card>
            <Field label="¿Alguna lesión, restricción alimentaria o comentario? (opcional)">
              <textarea
                className="input-field min-h-28 resize-none"
                value={draft.restrictions ?? ''}
                onChange={(e) => update({ restrictions: e.target.value })}
                placeholder="Ej: dolor de rodilla, intolerancia a la lactosa, vegetariano..."
              />
            </Field>
            <div className="mt-4 rounded-2xl bg-brand-500/10 border border-brand-500/30 p-3 text-sm text-brand-200">
              Con esta información generaremos tu plan semanal de entrenamiento y alimentación personalizado.
            </div>
          </Card>
        )}
      </div>

      <div className="flex gap-3 pt-2 safe-bottom">
        {step > 0 && (
          <Button variant="secondary" onClick={() => setStep(step - 1)}>
            Atrás
          </Button>
        )}
        <Button fullWidth disabled={!canAdvance()} onClick={handleNext}>
          {step === STEPS.length - 1 ? 'Generar mi plan' : 'Continuar'}
        </Button>
      </div>
    </div>
  )
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="block text-xs font-medium text-ink-400 mb-1.5">{label}</span>
      {children}
    </label>
  )
}
