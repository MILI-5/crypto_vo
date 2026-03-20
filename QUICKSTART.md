# Quick Start Guide

## Getting Started

This is a premium crypto tracker dashboard with production-grade UI/UX. Everything is set up and ready to use!

## 🎯 Key Components to Know

### 1. Layout Setup
The app uses a dark gradient background with glassmorphic cards throughout.

```tsx
// Your app will automatically use:
// - Plus Jakarta Sans for headings
// - Inter for body text
// - Premium color palette
// - Glass effects on all cards
```

### 2. Creating a Stat Card
```tsx
import { StatCard } from '@/components/StatCard'

<StatCard 
  title="Total Assets"
  value={1000000}
  change={15.5}
  icon={<Wallet size={20} />}
/>
```

### 3. Creating a Crypto Card
```tsx
import { CryptoCard } from '@/components/CryptoCard'

<CryptoCard
  symbol="BTC"
  name="Bitcoin"
  price={45230}
  change24h={2.5}
  marketCap={890e9}
  onFavorite={(symbol) => console.log(symbol)}
/>
```

### 4. Adding Charts
```tsx
import { ChartSection } from '@/components/ChartSection'

<ChartSection
  title="Portfolio Growth"
  data={chartData}
  lines={[
    { dataKey: 'value', stroke: '#00D9FF', name: 'Value' }
  ]}
/>
```

### 5. Creating Custom Cards
```tsx
import { PremiumCard } from '@/components/PremiumCard'

<PremiumCard variant="cyan">
  <h3>Your Content</h3>
</PremiumCard>
```

## 🎨 Using the Color System

### Access Colors via Tailwind Classes
```tsx
// Background colors
bg-background      // Deep navy
bg-bg-surface      // Card surfaces
bg-bg-muted        // Muted areas

// Text colors
text-text-primary     // Main text
text-text-secondary   // Muted text

// Accent colors
text-accent-cyan
text-accent-purple
text-accent-emerald
text-accent-red

// Background variations
bg-gradient-cyan
bg-gradient-purple
bg-gradient-emerald
```

## 📱 Mobile Navigation

Mobile navigation is built in and automatically hidden on desktop.

```tsx
import { MobileNav } from '@/components/MobileNav'

// Simply add to your layout:
<MobileNav />
```

## ⚡ Common Patterns

### Glass Card with Hover
```tsx
<PremiumCard className="hover:-translate-y-1">
  Content
</PremiumCard>
```

### Animated Number
```tsx
import { AnimatedNumber } from '@/components/AnimatedNumber'

<div className="text-3xl font-bold">
  $<AnimatedNumber value={245680.50} decimals={2} />
</div>
```

### Responsive Grid
```tsx
<div className="grid-responsive">
  {items.map(item => <CryptoCard key={item.id} {...item} />)}
</div>
```

### Loading State
```tsx
import { SkeletonCard, SkeletonGrid } from '@/components/SkeletonLoader'

<SkeletonGrid count={6} />
```

### Custom Button
```tsx
import { PremiumButton } from '@/components/PremiumButton'

<PremiumButton variant="primary" size="lg" icon={<ArrowUp />}>
  Buy Crypto
</PremiumButton>
```

## 🎯 Spacing Guidelines

```tsx
// Use gap utilities
<div className="gap-6">  // 1.5rem
<div className="gap-8">  // 2rem

// Use padding on cards
className="p-6"  // 1.5rem (standard card padding)
className="p-4"  // 1rem (compact)

// Responsive
className="px-4 md:px-6 lg:px-8"
```

## 🎨 Animation Tips

### Hover Animation
All premium cards automatically animate on hover. To customize:

```tsx
<PremiumCard className="hover:shadow-glow-cyan">
  Content
</PremiumCard>
```

### Staggered Animations
```tsx
{items.map((item, i) => (
  <div key={i} style={{ animationDelay: `${i * 0.1}s` }}>
    <StatCard {...item} />
  </div>
))}
```

### Loading Shimmer
```tsx
<div className="animate-shimmer">Loading...</div>
```

## 📊 Chart Customization

### Add Multiple Lines
```tsx
<ChartSection
  title="Assets"
  data={data}
  lines={[
    { dataKey: 'btc', stroke: '#00D9FF', name: 'Bitcoin' },
    { dataKey: 'eth', stroke: '#7C3AED', name: 'Ethereum' },
  ]}
/>
```

### Area Chart vs Line Chart
```tsx
// Use ChartSection for area charts
<ChartSection {...props} />

// Use LineChartSection for line charts
<LineChartSection {...props} />
```

## 🔧 Customizing Colors

To change the accent colors, edit `tailwind.config.ts`:

```ts
colors: {
  'accent-cyan': '#00D9FF',      // Change this
  'accent-purple': '#7C3AED',    // Or this
  'accent-emerald': '#10B981',   // Or this
}
```

## 📱 Mobile Considerations

1. Bottom navigation appears automatically on mobile
2. Add `pb-28 md:pb-8` to main content to avoid overlap
3. Use `hidden md:flex` to hide desktop elements on mobile
4. Touch targets are 44x44px minimum (already built-in)

## 🚀 Deployment Ready

Your app is production-ready with:
- ✅ Optimized fonts
- ✅ Smooth animations (60fps)
- ✅ Responsive design
- ✅ Dark mode by default
- ✅ Accessibility compliant
- ✅ Performance optimized

## 📚 Full Documentation

See:
- **DESIGN_SYSTEM.md** - Complete component guide
- **ENHANCEMENTS.md** - All enhancements made
- **tailwind.config.ts** - Design tokens

## 💡 Pro Tips

1. Use `.glass` class for instant glassmorphism
2. Keep animations to 300ms for smoothness
3. Use gap instead of margin/padding for spacing
4. Stick to 2-3 accent colors per screen
5. Mobile-first: design for mobile, enhance for desktop
6. Use semantic HTML (h1-h4, etc.)
7. Leverage the skeleton loaders for good UX
8. Customize AnimatedNumber for counters

## 🎪 Common Customizations

### Change Background Gradient
Edit `app/globals.css`:
```css
body {
  background: linear-gradient(135deg, #0A0E27 0%, #1A1F3A 100%);
}
```

### Adjust Border Colors
Edit `tailwind.config.ts`:
```ts
borderColor: {
  glass: 'rgba(0, 217, 255, 0.1)',  // Change opacity
}
```

### Modify Animation Speed
Edit `tailwind.config.ts`:
```ts
animation: {
  shimmer: 'shimmer 2s infinite',  // Change 2s
}
```

---

**Need more help?** Check the component files - they're well-documented with JSDoc comments.

Happy building! 🚀
