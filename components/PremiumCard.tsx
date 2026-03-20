'use client'

import React from 'react'

interface PremiumCardProps {
  children: React.ReactNode
  className?: string
  variant?: 'default' | 'cyan' | 'purple' | 'emerald'
  hover?: boolean
}

export function PremiumCard({ 
  children, 
  className = '', 
  variant = 'default',
  hover = true 
}: PremiumCardProps) {
  const variantStyles = {
    default: 'border-glass hover:border-accent-cyan/30',
    cyan: 'bg-gradient-cyan border border-accent-cyan/20',
    purple: 'bg-gradient-purple border border-accent-purple/20',
    emerald: 'bg-gradient-emerald border border-accent-emerald/20',
  }

  return (
    <div
      className={`
        glass rounded-2xl p-6 transition-all duration-300
        ${hover ? 'hover:shadow-lg hover:-translate-y-1 hover:scale-[1.02]' : ''}
        ${variantStyles[variant]}
        ${className}
      `}
    >
      {children}
    </div>
  )
}

export function GradientBorder({ 
  children, 
  className = '' 
}: { 
  children: React.ReactNode
  className?: string 
}) {
  return (
    <div className={`relative ${className}`}>
      <div className="absolute inset-0 bg-gradient-to-r from-accent-cyan via-accent-purple to-accent-cyan rounded-2xl p-[1px]">
        <div className="rounded-2xl h-full" style={{ background: 'hsl(225, 50%, 12%)' }} />
      </div>
      <div className="relative z-10 p-6 rounded-2xl">
        {children}
      </div>
    </div>
  )
}
