import Link from 'next/link'
import { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  href?: string
  className?: string
  onClick?: () => void
}

export function Card({ children, href, className = '', onClick }: CardProps) {
  const baseClasses = 'bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6 transition-all duration-200 hover:shadow-xl hover:border-gold-200 dark:hover:border-gold-700'
  
  const classes = `${baseClasses} ${className}`
  
  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    )
  }
  
  if (onClick) {
    return (
      <button onClick={onClick} className={classes}>
        {children}
      </button>
    )
  }
  
  return (
    <div className={classes}>
      {children}
    </div>
  )
}
