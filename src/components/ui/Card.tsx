import type { HTMLAttributes, ReactNode } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
}

export default function Card({ children, className = '', ...rest }: CardProps) {
  return (
    <div
      className={`rounded-3xl border border-ink-800 bg-ink-900/70 backdrop-blur-sm p-4 ${className}`}
      {...rest}
    >
      {children}
    </div>
  )
}
