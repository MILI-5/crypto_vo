'use client'

import React from 'react'
import { AnimatedNumber } from './AnimatedNumber'

interface StatCardProps {
  title: string
  value: number
  change?: number
  icon?: React.ReactNode
  prefix?: string
  suffix?: string
  decimals?: number
  trend?: 'up' | 'down'
  className?: string
}

export function StatCard({
  title,
  value,
  change,
  icon,
  prefix = '',
  suffix = '',
  decimals = 2,
  trend,
  className = '',
}: StatCardProps) {
  const isPositive = trend === 'up' || (change !== undefined && change >= 0)

  return (
    <div className={`glass rounded-2xl p-6 stagger-item ${className}`}>
      <div className="flex-between mb-4">
        <h3 className="text-sm font-medium text-gray-400 tracking-loose">{title}</h3>
        {icon && (
          <div className="flex-center w-10 h-10 rounded-lg bg-accent-cyan/10">
            {icon}
          </div>
        )}
      </div>

      <div className="space-y-2">
        <div className="text-3xl font-bold text-white">
          <AnimatedNumber
            value={value}
            prefix={prefix}
            suffix={suffix}
            decimals={decimals}
          />
        </div>

        {change !== undefined && (
          <div className="flex items-center gap-2">
            <span className={`text-sm font-medium ${
              isPositive ? 'text-accent-emerald' : 'text-accent-red'
            }`}>
              {isPositive ? '+' : ''}{change.toFixed(2)}%
            </span>
            <span className="text-xs text-gray-400">vs last week</span>
          </div>
        )}
      </div>
    </div>
  )
}
