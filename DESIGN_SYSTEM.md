# Premium Crypto Tracker - Design System

## Overview
This is a production-grade SaaS dashboard featuring a modern fintech aesthetic with glassmorphism, sophisticated typography, and smooth animations inspired by Stripe, Coinbase, and DAO DAO.

## 🎨 Color Palette

### Core Colors
- **Background**: `#0A0E27` (Deep Navy-Black)
- **Surface**: `#1A1F3A` (Card backgrounds)
- **Border**: `#2D3447` (Subtle dividers)

### Accent Colors (Primary 2-3 Accents)
- **Cyan**: `#00D9FF` (Primary actions, highlights)
- **Purple**: `#7C3AED` (Secondary emphasis)
- **Emerald**: `#10B981` (Positive trends, gains)
- **Red**: `#EF4444` (Losses, decline)

### Typography Colors
- **Text Primary**: `#F5F7FA` (Main text)
- **Text Secondary**: `#B0B7C0` (Muted, helper text)

## 📝 Typography

### Font Stack
- **Headings**: Plus Jakarta Sans (modern, distinctive)
- **Body**: Inter (clean, readable)

### Font Scale
- **H1**: 3.5rem (56px) - Bold
- **H2**: 2.25rem (36px) - Bold
- **H3**: 1.5rem (24px) - Semibold
- **Body**: 0.9375rem (15px) - Regular
- **Small**: 0.875rem (14px) - Regular
- **Micro**: 0.75rem (12px) - Regular

### Letter Spacing
- **Headings**: -0.01em (tight)
- **Body**: 0em (standard)
- **Labels**: 0.01em (slightly loose)

## 🌟 Key Design Features

### Glassmorphism
- Backdrop blur (10px) with semi-transparent background
- `rgba(26, 31, 58, 0.8)` background color
- Subtle cyan border `rgba(0, 217, 255, 0.1)`
- Smooth transitions and hover effects

### Shadows & Depth
- **Soft Shadow**: `0 4px 6px -1px rgba(0, 0, 0, 0.1)`
- **Medium Shadow**: `0 10px 15px -3px rgba(0, 0, 0, 0.2)`
- **Deep Shadow**: `0 20px 25px -5px rgba(0, 0, 0, 0.3)`
- **Glow Cyan**: `0 0 20px rgba(0, 217, 255, 0.3)`
- **Glow Purple**: `0 0 20px rgba(124, 58, 237, 0.3)`

### Border Radius
- **Default**: `rounded-2xl` (1rem)
- **Large**: `rounded-3xl` (1.5rem)
- **Component**: `rounded-lg` (1rem)

## ✨ Components

### PremiumCard
Glassmorphic card with hover animations and optional variant colors.

```tsx
<PremiumCard variant="cyan" hover={true}>
  Content here
</PremiumCard>
```

**Variants**: `default`, `cyan`, `purple`, `emerald`

### StatCard
Animated stat display with counter animation on mount.

```tsx
<StatCard 
  title="Total Portfolio" 
  value={245680.50} 
  change={12.5}
  icon={<Wallet size={20} />}
/>
```

### CryptoCard
Crypto asset card with mini chart and favorite toggle.

```tsx
<CryptoCard
  symbol="BTC"
  name="Bitcoin"
  price={45230.50}
  change24h={2.45}
  marketCap={890e9}
  onFavorite={handleFavorite}
/>
```

### ChartSection & LineChartSection
Premium chart components with smooth animations and custom tooltips.

```tsx
<ChartSection
  title="Portfolio Value"
  data={chartData}
  lines={[
    { dataKey: 'value', stroke: '#00D9FF', name: 'Portfolio' }
  ]}
  height={300}
/>
```

### SkeletonLoader
Animated skeleton loaders with shimmer effect.

```tsx
<SkeletonCard />
<SkeletonText />
<SkeletonChart />
<SkeletonGrid count={6} />
```

### MobileNav
Bottom navigation for mobile devices (hidden on desktop).

```tsx
<MobileNav />
```

## 🎯 Animation System

### Keyframes
- **shimmer**: Animated loading effect (2s infinite)
- **pulse-glow**: Subtle glow pulse (2s infinite)
- **float**: Gentle floating motion (3s infinite)
- **slide-up**: Entrance animation (0.5s)
- **fade-in**: Fade entrance (0.3s)

### Hover Effects
- Cards: `-translate-y-1 scale-[1.02]` with shadow enhancement
- Buttons: `scale-[1.05]` with glow effect
- Icons: Smooth color transitions

### Transitions
- Standard duration: `300ms ease-out`
- All interactive elements have smooth transitions
- Staggered animations for list items (0.05s-0.1s delay)

## 📐 Spacing System

### Container Padding
- Mobile: `px-4` (1rem)
- Tablet: `md:px-6` (1.5rem)
- Desktop: `lg:px-8` (2rem)

### Card Padding
- Standard: `p-6` (1.5rem)
- Compact: `p-4` (1rem)

### Gap Utilities
- Section gap: `gap-8` (2rem)
- Component gap: `gap-6` (1.5rem)
- Compact: `gap-4` (1rem)

## 🎪 Responsive Grid

### Grid Responsive
- Desktop: 3 columns
- Tablet: 2 columns
- Mobile: 1 column
- Gap: 6 (1.5rem)

```tsx
<div className="grid-responsive">
  {items.map(item => <CryptoCard key={item.id} {...item} />)}
</div>
```

## 🎨 Utility Classes

### Flexbox
- `.flex-center` - Centered flex container
- `.flex-between` - Space-between with centered items

### Gradient Backgrounds
- `.bg-gradient-cyan` - Cyan gradient overlay
- `.bg-gradient-purple` - Purple gradient overlay
- `.bg-gradient-emerald` - Emerald gradient overlay

### Text
- `.text-muted` - Secondary text color
- `.gradient-text` - Animated gradient text

### Focus States
- Ring color: Cyan
- Ring width: 2px
- Ring offset: 2px

## 📱 Mobile Optimizations

### Touch Targets
- Minimum height/width: 44x44px
- Button padding: Generous spacing
- Input fields: Touch-friendly sizing

### Mobile Navigation
- Bottom navigation bar (sticky)
- 5 main tabs: Dashboard, Markets, Watchlist, Portfolio, Profile
- Smooth transitions on tab change
- Hidden on desktop (md:hidden)

### Responsive Spacing
- Mobile: Slightly reduced but generous padding
- Stacked layouts on mobile
- Sheet-based modals for interactions
- Swipe-friendly gestures

## 🔧 Usage Tips

1. **Always use glass effect**: Use `.glass` or `PremiumCard` for card elements
2. **Consistent spacing**: Use gap utilities instead of margin/padding combos
3. **Animations**: Keep transitions to 300ms for smooth feel
4. **Color restraint**: Stick to 2-3 accent colors max
5. **Typography hierarchy**: Use h1-h4 tags appropriately
6. **Mobile first**: Always design for mobile, then enhance for desktop
7. **Accessibility**: Use semantic HTML and ARIA attributes
8. **Loading states**: Use skeleton loaders instead of spinners

## 🚀 Performance Tips

- Use `AnimatedNumber` for counter animations
- Lazy load charts and heavy components
- Use skeleton loaders for perceived performance
- Keep animations to transform/opacity for 60fps
- Use CSS-in-JS for dynamic styles

## 📚 File Structure

```
app/
├── layout.tsx           # Root layout with fonts
├── page.tsx             # Main dashboard page
└── globals.css          # Global styles and utilities

components/
├── PremiumCard.tsx      # Glassmorphic card
├── StatCard.tsx         # Stat display with animation
├── CryptoCard.tsx       # Crypto asset card
├── ChartSection.tsx     # Premium charts
├── SkeletonLoader.tsx   # Loading states
├── AnimatedNumber.tsx   # Number counter
├── Header.tsx           # Header navigation
├── PremiumButton.tsx    # Button variants
└── MobileNav.tsx        # Mobile navigation

tailwind.config.ts       # Design tokens
```

---

**Built with Next.js 16, React 19, Tailwind CSS 4, and Recharts**
