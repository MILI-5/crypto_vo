'use client'

import React, { ButtonHTMLAttributes } from 'react'

interface PremiumButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
  icon?: React.ReactNode
}

export function PremiumButton({
  variant = 'primary',
  size = 'md',
  children,
  icon,
  className = '',
  ...props
}: PremiumButtonProps) {
  const baseStyles = 'font-medium rounded-lg transition-all duration-300'

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  }

  const variantStyles = {
    primary: 'bg-gradient-to-r from-accent-cyan to-accent-purple text-black hover:shadow-glow-cyan scale-100 hover:scale-105 active:scale-95',
    secondary: 'glass text-accent-cyan hover:bg-accent-cyan/10 hover:border-accent-cyan/50',
    tertiary: 'bg-[hsl(225,20%,20%)] text-white hover:bg-[hsl(225,20%,25%)]',
    ghost: 'text-white hover:bg-[hsl(225,20%,20%)]/50',
  }

  return (
    <button
      className={`
        ${baseStyles}
        ${sizeStyles[size]}
        ${variantStyles[variant]}
        flex items-center justify-center gap-2
        ${className}
      `}
      {...props}
    >
      {icon && <span>{icon}</span>}
      {children}
    </button>
  )
}
