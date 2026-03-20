'use client'

import { Search, Bell, Settings } from 'lucide-react'

interface HeaderProps {
  title: string
  subtitle?: string
  showSearch?: boolean
  onSearch?: (query: string) => void
}

export function Header({
  title,
  subtitle,
  showSearch = true,
  onSearch,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-glass border-b border-glass transition-smooth">
      <div className="container-px py-4 flex-between">
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-text-primary">{title}</h1>
          {subtitle && (
            <p className="text-sm text-text-secondary mt-1">{subtitle}</p>
          )}
        </div>

        <div className="flex-center gap-4">
          {showSearch && (
            <div className="hidden md:flex items-center gap-2 glass rounded-xl px-4 py-2 border border-glass hover:border-accent-cyan/30 transition-smooth">
              <Search size={18} className="text-text-secondary" />
              <input
                type="text"
                placeholder="Search..."
                onChange={(e) => onSearch?.(e.target.value)}
                className="bg-transparent text-sm text-text-primary placeholder:text-text-secondary outline-none w-40 transition-smooth"
              />
            </div>
          )}
          <button className="flex-center w-10 h-10 rounded-lg hover:bg-bg-muted transition-smooth hover:shadow-glow-cyan group">
            <Bell size={20} className="text-text-secondary group-hover:text-accent-cyan transition-colors" />
          </button>
          <button className="flex-center w-10 h-10 rounded-lg hover:bg-bg-muted transition-smooth hover:shadow-glow-cyan group">
            <Settings size={20} className="text-text-secondary group-hover:text-accent-cyan transition-colors" />
          </button>
        </div>
      </div>
    </header>
  )
}
