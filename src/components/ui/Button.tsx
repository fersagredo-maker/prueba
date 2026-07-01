import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'ghost'
  fullWidth?: boolean
}

const VARIANT_CLASSES: Record<string, string> = {
  primary:
    'bg-brand-500 text-ink-950 font-semibold hover:bg-brand-400 active:bg-brand-600 shadow-lg shadow-brand-500/20',
  secondary:
    'bg-ink-800 text-ink-100 font-medium hover:bg-ink-700 active:bg-ink-800 border border-ink-700',
  ghost: 'bg-transparent text-ink-300 hover:text-ink-100 hover:bg-ink-800/60 font-medium',
}

export default function Button({
  children,
  variant = 'primary',
  fullWidth,
  className = '',
  ...rest
}: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-[15px] transition-all duration-150 disabled:opacity-40 disabled:pointer-events-none ${
        VARIANT_CLASSES[variant]
      } ${fullWidth ? 'w-full' : ''} ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}
