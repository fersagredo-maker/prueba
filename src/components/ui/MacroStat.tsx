interface MacroStatProps {
  label: string
  value: number
  color: string
}

export default function MacroStat({ label, value, color }: MacroStatProps) {
  return (
    <div className="flex-1 rounded-2xl bg-ink-800/60 py-2.5 text-center">
      <p className="text-base font-bold" style={{ color }}>
        {value}g
      </p>
      <p className="text-[11px] text-ink-400 mt-0.5">{label}</p>
    </div>
  )
}
