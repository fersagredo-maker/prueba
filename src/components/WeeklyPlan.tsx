import { useState } from 'react'
import Card from './ui/Card'
import MacroStat from './ui/MacroStat'
import type { WeeklyPlan } from '../types'

interface WeeklyPlanProps {
  plan: WeeklyPlan
}

const SHORT_DAYS = ['LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB', 'DOM']

export default function WeeklyPlanView({ plan }: WeeklyPlanProps) {
  const todayIndex = (new Date().getDay() + 6) % 7 // lunes = 0
  const [selected, setSelected] = useState(todayIndex)
  const day = plan.days[selected]

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-7 gap-1.5">
        {plan.days.map((d, i) => (
          <button
            key={i}
            onClick={() => setSelected(i)}
            className={`flex flex-col items-center gap-1 rounded-2xl py-2.5 transition-all ${
              selected === i
                ? 'bg-brand-500 text-ink-950'
                : d.isRestDay
                ? 'bg-ink-900 text-ink-500 border border-ink-800'
                : 'bg-ink-900 text-ink-200 border border-ink-800'
            }`}
          >
            <span className="text-[10px] font-semibold tracking-wide">{SHORT_DAYS[i]}</span>
            <span className={`h-1.5 w-1.5 rounded-full ${d.isRestDay ? 'bg-ink-600' : 'bg-accent-500'}`} />
          </button>
        ))}
      </div>

      <Card className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-ink-50">{day.dayName}</h2>
            <p className="text-sm text-ink-400">{day.isRestDay ? 'Día de descanso' : day.splitLabel}</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-brand-400">{day.calories}</p>
            <p className="text-xs text-ink-400 -mt-1">kcal sugeridas</p>
          </div>
        </div>

        <div className="flex gap-2">
          <MacroStat label="Proteína" value={day.protein} color="#46d38c" />
          <MacroStat label="Carbohidratos" value={day.carbs} color="#ff9f4a" />
          <MacroStat label="Grasas" value={day.fat} color="#60a5fa" />
        </div>

        {!day.isRestDay && (
          <div>
            <h3 className="text-sm font-semibold text-ink-200 mb-2 mt-1">Rutina de ejercicios</h3>
            <div className="space-y-2">
              {day.exercises.map((ex, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between rounded-xl bg-ink-800/60 px-3 py-2.5"
                >
                  <div>
                    <p className="text-sm font-medium text-ink-100">{ex.name}</p>
                    {ex.notes && <p className="text-[11px] text-accent-400 mt-0.5">{ex.notes}</p>}
                  </div>
                  <div className="text-right text-xs text-ink-400 shrink-0 pl-3">
                    <p className="text-ink-200 font-semibold">
                      {ex.sets} x {ex.reps}
                    </p>
                    <p>desc. {ex.rest}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div>
          <h3 className="text-sm font-semibold text-ink-200 mb-2 mt-1">Pauta de alimentación</h3>
          <div className="space-y-2">
            {day.mealSuggestions.map((meal, i) => (
              <div key={i} className="rounded-xl bg-ink-800/60 px-3 py-2.5">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-ink-100">{meal.name}</p>
                  <p className="text-xs text-ink-400">{meal.calories} kcal</p>
                </div>
                <p className="text-xs text-ink-400 mt-1">{meal.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  )
}
