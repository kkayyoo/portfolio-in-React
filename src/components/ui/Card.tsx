import type { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
}

export default function Card({ children, className = '' }: CardProps) {
  return (
    <div className={`bg-white rounded-xl shadow-sm border border-[#f0e8e0] hover:shadow-md transition-shadow duration-200 ${className}`}>
      {children}
    </div>
  )
}
