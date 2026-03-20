'use client'

import { useState, useEffect } from 'react'
import {
  BarChart3,
  TrendingUp,
  Wallet,
  PieChart,
  ArrowUpRight,
  ArrowDownLeft,
  Search,
  Settings,
  Bell,
} from 'lucide-react'
import { StatCard } from '@/components/StatCard'
import { PremiumCard } from '@/components/PremiumCard'
import { CryptoCard } from '@/components/CryptoCard'
import { ChartSection, LineChartSection } from '@/components/ChartSection'
import { SkeletonGrid, SkeletonChart } from '@/components/SkeletonLoader'
import { MobileNav } from '@/components/MobileNav'

// Mock data
const portfolioStats = [
  { title: 'Total Portfolio', value: 245680.50, change: 12.5, icon: <Wallet size={20} /> },
  { title: '24h Profit/Loss', value: 3450.25, change: 8.2, icon: <TrendingUp size={20} /> },
  { title: 'Assets', value: 12, change: 2, icon: <PieChart size={20} /> },
  { title: 'Daily Return', value: 1.85, suffix: '%', decimals: 2, icon: <BarChart3 size={20} /> },
]

const cryptoAssets = [
  {
    symbol: 'BTC',
    name: 'Bitcoin',
    price: 45230.50,
    change24h: 2.45,
    marketCap: 890e9,
  },
  {
    symbol: 'ETH',
    name: 'Ethereum',
    price: 2450.80,
    change24h: 1.85,
    marketCap: 294e9,
  },
  {
    symbol: 'SOL',
    name: 'Solana',
    price: 189.45,
    change24h: -0.65,
    marketCap: 61e9,
  },
  {
    symbol: 'ADA',
    name: 'Cardano',
    price: 0.9450,
    change24h: 3.21,
    marketCap: 33e9,
  },
  {
    symbol: 'XRP',
    name: 'Ripple',
    price: 2.45,
    change24h: 1.12,
    marketCap: 130e9,
  },
  {
    symbol: 'DOT',
    name: 'Polkadot',
    price: 7.85,
    change24h: 0.89,
    marketCap: 11e9,
  },
]

const chartData = [
  { name: 'Jan', value: 180000, trend: 185000 },
  { name: 'Feb', value: 195000, trend: 190000 },
  { name: 'Mar', value: 210000, trend: 208000 },
  { name: 'Apr', value: 225000, trend: 220000 },
  { name: 'May', value: 235000, trend: 238000 },
  { name: 'Jun', value: 245680, trend: 248000 },
]

const gainersChartData = [
  { name: 'Mon', "Bitcoin": 45000, "Ethereum": 2400 },
  { name: 'Tue', "Bitcoin": 45100, "Ethereum": 2420 },
  { name: 'Wed', "Bitcoin": 45200, "Ethereum": 2440 },
  { name: 'Thu', "Bitcoin": 45230, "Ethereum": 2450 },
  { name: 'Fri', "Bitcoin": 45150, "Ethereum": 2430 },
  { name: 'Sat', "Bitcoin": 45280, "Ethereum": 2460 },
  { name: 'Sun', "Bitcoin": 45230, "Ethereum": 2450 },
]

export default function Dashboard() {
  const [mounted, setMounted] = useState(false)
  const [favorites, setFavorites] = useState<string[]>([])

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleFavorite = (symbol: string) => {
    setFavorites(prev =>
      prev.includes(symbol)
        ? prev.filter(s => s !== symbol)
        : [...prev, symbol]
    )
  }

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-bg-surface to-background">
        <div className="container-px py-8">
          <SkeletonGrid count={4} />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-bg-surface to-background">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl glass border-b">
        <div className="container-px py-4 flex-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Portfolio</h1>
            <p className="text-sm text-gray-400">Welcome back, Trader</p>
          </div>

          <div className="flex-center gap-4">
            <div className="hidden md:flex items-center gap-2 glass rounded-xl px-4 py-2">
              <Search size={18} className="text-gray-400" />
              <input
                type="text"
                placeholder="Search assets..."
                className="bg-transparent text-sm text-white placeholder:text-gray-400 outline-none w-32"
              />
            </div>
            <button className="flex-center w-10 h-10 rounded-lg hover:bg-[hsl(225,20%,20%)]/50 transition-all duration-300">
              <Bell size={20} className="text-white" />
            </button>
            <button className="flex-center w-10 h-10 rounded-lg hover:bg-[hsl(225,20%,20%)]/50 transition-all duration-300">
              <Settings size={20} className="text-white" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container-px py-8 pb-28 md:pb-8">
        {/* Portfolio Stats */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-white mb-6">Portfolio Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {portfolioStats.map((stat, index) => (
              <div key={index} style={{ animationDelay: `${index * 0.1}s` }}>
                <StatCard {...stat} />
              </div>
            ))}
          </div>
        </section>

        {/* Charts Section */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-white mb-6">Performance</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ChartSection
              title="Portfolio Value"
              description="Your portfolio performance over time"
              data={chartData}
              lines={[
                { dataKey: 'value', stroke: '#00D9FF', name: 'Portfolio' },
                { dataKey: 'trend', stroke: '#7C3AED', name: 'Trend' },
              ]}
              height={300}
            />
            <LineChartSection
              title="Top Gainers"
              description="Bitcoin vs Ethereum performance"
              data={gainersChartData}
              lines={[
                { dataKey: 'Bitcoin', stroke: '#00D9FF', name: 'Bitcoin' },
                { dataKey: 'Ethereum', stroke: '#7C3AED', name: 'Ethereum' },
              ]}
              height={300}
            />
          </div>
        </section>

        {/* Assets Section */}
        <section className="mb-12">
          <div className="flex-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-white">Your Assets</h2>
              <p className="text-sm text-gray-400 mt-1">Manage your crypto portfolio</p>
            </div>
            <button className="glass rounded-lg px-4 py-2 text-sm font-medium text-accent-cyan hover:bg-accent-cyan/10 transition-all duration-300">
              + Add Asset
            </button>
          </div>

          <div className="grid-responsive">
            {cryptoAssets.map((asset, index) => (
              <div key={asset.symbol} style={{ animationDelay: `${index * 0.05}s` }}>
                <CryptoCard
                  {...asset}
                  onFavorite={handleFavorite}
                  isFavorite={favorites.includes(asset.symbol)}
                  icon={
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-accent-cyan to-accent-purple" />
                  }
                />
              </div>
            ))}
          </div>
        </section>

        {/* Quick Actions */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-white mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <PremiumCard variant="cyan" className="flex-center flex-col gap-4 py-8">
              <ArrowUpRight size={32} className="text-accent-cyan" />
              <h3 className="text-lg font-semibold text-white">Buy Crypto</h3>
              <p className="text-sm text-gray-400 text-center">Purchase cryptocurrency instantly</p>
            </PremiumCard>

            <PremiumCard variant="purple" className="flex-center flex-col gap-4 py-8">
              <ArrowDownLeft size={32} className="text-accent-purple" />
              <h3 className="text-lg font-semibold text-white">Sell Assets</h3>
              <p className="text-sm text-gray-400 text-center">Convert to fiat currency</p>
            </PremiumCard>

            <PremiumCard variant="emerald" className="flex-center flex-col gap-4 py-8">
              <Wallet size={32} className="text-accent-emerald" />
              <h3 className="text-lg font-semibold text-white">Transfer</h3>
              <p className="text-sm text-gray-400 text-center">Send to external wallet</p>
            </PremiumCard>
          </div>
        </section>
      </main>

      {/* Mobile Navigation */}
      <MobileNav />
    </div>
  )
}
