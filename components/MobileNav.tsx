'use client'

import { BarChart3, TrendingUp, Heart, Wallet, User } from 'lucide-react'
import { useState } from 'react'

interface NavItem {
  id: string
  label: string
  icon: React.ReactNode
  active?: boolean
}

const navItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <BarChart3 size={24} /> },
  { id: 'markets', label: 'Markets', icon: <TrendingUp size={24} /> },
  { id: 'watchlist', label: 'Watchlist', icon: <Heart size={24} /> },
  { id: 'portfolio', label: 'Portfolio', icon: <Wallet size={24} /> },
  { id: 'profile', label: 'Profile', icon: <User size={24} /> },
]

export function MobileNav() {
  const [activeTab, setActiveTab] = useState('dashboard')

  return (
    <nav className="fixed bottom-0 left-0 right-0 md:hidden z-50 glass border-t border-glass">
      <div className="flex items-center justify-around h-20">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`
              flex flex-col items-center justify-center w-16 h-16 gap-1
              rounded-xl transition-smooth
              ${
                activeTab === item.id
                  ? 'bg-accent-cyan/10 text-accent-cyan'
                  : 'text-text-secondary hover:text-text-primary'
              }
            `}
          >
            {item.icon}
            <span className="text-xs font-medium">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}
