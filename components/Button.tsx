import Link from 'next/link'
import { ReactNode } from 'react'

interface ButtonProps {
  href?: string
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  children: ReactNode
  className?: string
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
}

export function Button({ 
  href, 
  variant = 'primary', 
  size = 'md', 
  children, 
  className = '', 
  onClick,
  type = 'button'
}: ButtonProps) {
  const baseClasses = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus-ring'
  
  const variantClasses = {
    primary: 'bg-gold-600 hover:bg-gold-700 text-white shadow-lg hover:shadow-gold-500/25',
    secondary: 'bg-white hover:bg-gray-50 text-primary-600 shadow-lg hover:shadow-gray-500/25',
    outline: 'border-2 border-current hover:bg-current hover:text-white text-current',
  }
  
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  }
  
  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`
  
  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    )
  }
  
  return (
    <button 
      type={type}
      onClick={onClick} 
      className={classes}
    >
      {children}
    </button>
  )
}
