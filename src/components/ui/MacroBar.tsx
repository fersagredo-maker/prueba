interface MacroBarProps {
  label: string
  value: number
  target: number
  unit?: string
  color: string
}

export default function MacroBar({ label, value, target, unit = 'g', color }: MacroBarProps) {
  const pct = target > 0 ? Math.min(100, Math.round((value / target) * 100)) : 0
  return (
    <div>
      <div className="flex items-baseline justify-between text-xs mb-1">
        <span className="text-ink-300 font-medium">{label}</span>
        <span className="text-ink-400">
          <span className="text-ink-100 font-semibold">{value}</span>
          {' / '}
          {target}
          {unit}
        </span>
      </div>
      <div className="h-2 w-full rounded-full bg-ink-800 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${pct}%`, background: color }}
        />
      </div>
    </div>
  )
}
