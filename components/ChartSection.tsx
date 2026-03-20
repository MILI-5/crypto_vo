'use client'

import React, { useState } from 'react'
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ComposedChart,
  Bar,
} from 'recharts'

interface ChartData {
  name: string
  [key: string]: number | string
}

interface ChartSectionProps {
  title: string
  description?: string
  data: ChartData[]
  lines?: Array<{
    dataKey: string
    stroke: string
    name: string
  }>
  height?: number
  showLegend?: boolean
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass rounded-lg p-3 border shadow-lg">
        <p className="text-xs text-gray-400">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} style={{ color: entry.color }} className="text-sm font-semibold">
            {entry.name}: {typeof entry.value === 'number' ? entry.value.toFixed(2) : entry.value}
          </p>
        ))}
      </div>
    )
  }
  return null
}

export function ChartSection({
  title,
  description,
  data,
  lines,
  height = 300,
  showLegend = true,
}: ChartSectionProps) {
  const [selectedLine, setSelectedLine] = useState<string | null>(null)

  const defaultLines = lines || [
    { dataKey: 'value', stroke: '#00D9FF', name: 'Value' },
  ]

  return (
    <div className="glass rounded-2xl p-6 stagger-item">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-white mb-1">{title}</h3>
        {description && (
          <p className="text-sm text-gray-400">{description}</p>
        )}
      </div>

      <ResponsiveContainer width="100%" height={height}>
        <AreaChart
          data={data}
          margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorCyan" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#00D9FF" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#00D9FF" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorPurple" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#7C3AED" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="rgba(45, 52, 71, 0.3)"
            vertical={false}
          />
          <XAxis
            dataKey="name"
            stroke="rgba(176, 183, 192, 0.5)"
            style={{ fontSize: '12px' }}
            tick={{ fill: '#B0B7C0' }}
          />
          <YAxis
            stroke="rgba(176, 183, 192, 0.5)"
            style={{ fontSize: '12px' }}
            tick={{ fill: '#B0B7C0' }}
          />
          <Tooltip content={<CustomTooltip />} />
          {showLegend && (
            <Legend
              wrapperStyle={{ paddingTop: '20px' }}
              iconType="line"
            />
          )}
          {defaultLines.map((line, index) => (
            <Area
              key={line.dataKey}
              type="monotone"
              dataKey={line.dataKey}
              stroke={line.stroke}
              fillOpacity={0.2}
              fill={index === 0 ? 'url(#colorCyan)' : 'url(#colorPurple)'}
              name={line.name}
              animationDuration={300}
              isAnimationActive={true}
            />
          ))}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

export function LineChartSection({
  title,
  description,
  data,
  lines,
  height = 300,
}: ChartSectionProps) {
  const defaultLines = lines || [
    { dataKey: 'value', stroke: '#00D9FF', name: 'Value' },
  ]

  return (
    <div className="glass rounded-2xl p-6 stagger-item">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-white mb-1">{title}</h3>
        {description && (
          <p className="text-sm text-gray-400">{description}</p>
        )}
      </div>

      <ResponsiveContainer width="100%" height={height}>
        <LineChart
          data={data}
          margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="rgba(45, 52, 71, 0.3)"
            vertical={false}
          />
          <XAxis
            dataKey="name"
            stroke="rgba(176, 183, 192, 0.5)"
            style={{ fontSize: '12px' }}
            tick={{ fill: '#B0B7C0' }}
          />
          <YAxis
            stroke="rgba(176, 183, 192, 0.5)"
            style={{ fontSize: '12px' }}
            tick={{ fill: '#B0B7C0' }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ paddingTop: '20px' }} />
          {defaultLines.map((line) => (
            <Line
              key={line.dataKey}
              type="monotone"
              dataKey={line.dataKey}
              stroke={line.stroke}
              name={line.name}
              strokeWidth={2}
              dot={false}
              animationDuration={300}
              isAnimationActive={true}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
