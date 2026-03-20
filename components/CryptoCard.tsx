'use client'

import React, { useState } from 'react'
import { TrendingUp, TrendingDown, Star } from 'lucide-react'
import { AnimatedNumber } from './AnimatedNumber'

interface CryptoCardProps {
  symbol: string
  name: string
  price: number
  change24h: number
  marketCap?: number
  icon?: React.ReactNode
  miniChart?: React.ReactNode
  onFavorite?: (symbol: string) => void
  isFavorite?: boolean
}

export function CryptoCard({
  symbol,
  name,
  price,
  change24h,
  marketCap,
  icon,
  miniChart,
  onFavorite,
  isFavorite = false,
}: CryptoCardProps) {
  const [favorite, setFavorite] = useState(isFavorite)
  const isPositive = change24h >= 0

  const handleFavorite = () => {
    setFavorite(!favorite)
    onFavorite?.(symbol)
  }

  return (
    <div className={`
      glass rounded-2xl p-6 stagger-item cursor-pointer
      transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:scale-[1.02]
      ${isPositive ? 'border-accent-emerald/20' : 'border-accent-red/20'}
    `}>
      <div className="flex-between mb-4">
        <div className="flex items-center gap-3">
          {icon && (
            <div className="flex-center w-10 h-10 rounded-lg bg-accent-cyan/10">
              {icon}
            </div>
          )}
          <div>
            <h3 className="font-semibold text-white">{symbol}</h3>
            <p className="text-xs text-gray-400">{name}</p>
          </div>
        </div>
        <button
          onClick={handleFavorite}
          className="transition-all duration-300 hover:scale-110"
        >
          <Star
            size={20}
            className={favorite ? 'fill-accent-cyan text-accent-cyan' : 'text-text-secondary'}
          />
        </button>
      </div>

      <div className="space-y-4">
        <div>
          <p className="text-xs text-gray-400 mb-1">Price</p>
          <p className="text-2xl font-bold text-white">
            $<AnimatedNumber value={price} decimals={2} />
          </p>
        </div>

        {miniChart && (
          <div className="h-16 rounded-lg bg-gradient-to-br from-accent-cyan/10 to-accent-purple/10 flex items-end justify-between px-2 py-2">
            {miniChart}
          </div>
        )}

        <div className="flex-between pt-4 border-t border-[#2D3447]">
          <span className="text-xs text-gray-400">24h Change</span>
          <div className={`flex items-center gap-1 font-semibold ${
            isPositive ? 'text-accent-emerald' : 'text-accent-red'
          }`}>
            {isPositive ? (
              <TrendingUp size={16} />
            ) : (
              <TrendingDown size={16} />
            )}
            {isPositive ? '+' : ''}{change24h.toFixed(2)}%
          </div>
        </div>

        {marketCap && (
          <div className="flex-between text-xs pt-2">
            <span className="text-gray-400">Market Cap</span>
            <span className="text-white font-medium">
              $<AnimatedNumber value={marketCap / 1e9} decimals={1} suffix="B" />
            </span>
          </div>
        )}
      </div>
    </div>
  )
}
