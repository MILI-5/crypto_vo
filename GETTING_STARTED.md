# Getting Started with Premium Crypto Tracker

Welcome! This guide will get you up and running in 5 minutes.

## ⚡ Quick Start (5 minutes)

### 1. Install Dependencies
```bash
pnpm install
```

### 2. Start Development Server
```bash
pnpm dev
```

### 3. Open in Browser
Visit `http://localhost:3000`

**That's it! You now have a premium crypto tracker running.** 🎉

---

## 🎨 What You See

### Header
- Title and subtitle
- Search bar (desktop only)
- Settings and notification buttons
- Sticky with blur effect on scroll

### Portfolio Overview
- 4 animated stat cards
- Counter animations on mount
- Real-time value display
- Change indicators (up/down)

### Performance Charts
- Portfolio value over time
- Top gainers comparison
- Area and line chart variants
- Interactive tooltips on hover

### Your Assets
- 6 crypto asset cards
- Price and 24h change
- Favorite toggle
- Responsive grid (3→2→1 columns)

### Quick Actions
- Buy Crypto button
- Sell Assets button
- Transfer button
- Glassmorphic card designs

### Mobile Navigation
- Appears at bottom on mobile only
- 5 main tabs
- Smooth transitions
- Touch-optimized (44x44px)

---

## 📁 Project Files

```
Key files to know:

app/
├── layout.tsx           ← Fonts and setup
├── page.tsx             ← Main dashboard page
└── globals.css          ← Styles and animations

components/             ← All the premium components
├── StatCard.tsx
├── CryptoCard.tsx
├── ChartSection.tsx
└── ...others

tailwind.config.ts      ← Colors and design tokens
```

---

## 🎯 Next Steps

### To Customize Colors
Edit `tailwind.config.ts`:
```ts
colors: {
  'accent-cyan': '#00D9FF',       // Change primary accent
  'accent-purple': '#7C3AED',     // Change secondary
  'accent-emerald': '#10B981',    // Change success color
}
```

### To Customize Fonts
Edit `app/layout.tsx`:
```ts
// Change font imports here
import { Your_Font } from 'next/font/google'
```

### To Add a New Component
Create `components/MyComponent.tsx`:
```tsx
'use client'

export function MyComponent() {
  return (
    <div className="glass rounded-2xl p-6">
      My content
    </div>
  )
}
```

### To Modify Animations
Edit `app/globals.css`:
```css
@keyframes myAnimation {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
```

---

## 💡 Common Tasks

### Add a New Stat Card
```tsx
import { StatCard } from '@/components/StatCard'

<StatCard 
  title="My Metric"
  value={12345}
  change={5.2}
  icon={<Icon size={20} />}
/>
```

### Add a New Crypto
```tsx
import { CryptoCard } from '@/components/CryptoCard'

<CryptoCard
  symbol="XYZ"
  name="My Coin"
  price={123.45}
  change24h={2.1}
  marketCap={1e9}
/>
```

### Create a Chart
```tsx
import { ChartSection } from '@/components/ChartSection'

<ChartSection
  title="My Chart"
  data={[
    { name: 'Jan', value: 100 },
    { name: 'Feb', value: 200 },
  ]}
/>
```

### Add a Glass Card
```tsx
import { PremiumCard } from '@/components/PremiumCard'

<PremiumCard variant="cyan">
  Content with glass effect
</PremiumCard>
```

---

## 🎨 Using Colors

### CSS Classes
```tsx
// Background
className="bg-background"      // Main background
className="bg-bg-surface"      // Card background
className="bg-bg-muted"        // Muted areas

// Text
className="text-text-primary"    // Main text
className="text-text-secondary"  // Muted text

// Accents
className="text-accent-cyan"
className="text-accent-purple"
className="text-accent-emerald"
className="text-accent-red"
```

### With Gradient
```tsx
className="bg-gradient-cyan"    // Cyan gradient
className="bg-gradient-purple"  // Purple gradient
className="bg-gradient-emerald" // Emerald gradient
```

---

## 📱 Mobile Development

### Test Mobile
```bash
# In browser DevTools, toggle device toolbar (Ctrl+Shift+M)
# Or visit on your phone: http://[your-ip]:3000
```

### Mobile Classes
```tsx
// Hidden on mobile, shown on desktop
className="hidden md:flex"

// Responsive grid
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"

// Responsive spacing
className="px-4 md:px-6 lg:px-8"
```

---

## 🚀 Deploying

### To Vercel (1 click)
1. Push code to GitHub
2. Visit `vercel.com`
3. Import your repository
4. Click Deploy ✨

### Manual Deploy
```bash
npm run build
npm start
```

---

## 📚 Documentation Reference

### Quick Reference Files
- **README.md** - Overview
- **QUICKSTART.md** - Developer quick start
- **DESIGN_SYSTEM.md** - Complete component guide
- **ENHANCEMENTS.md** - All improvements made
- **IMPLEMENTATION_SUMMARY.md** - Technical details

---

## 🎯 Project Structure at a Glance

```
Root
├── app/
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Main page
│   └── globals.css          # Global styles
│
├── components/              # All components
│   ├── StatCard.tsx
│   ├── CryptoCard.tsx
│   ├── ChartSection.tsx
│   └── ...others
│
├── tailwind.config.ts       # Tailwind config
├── package.json             # Dependencies
├── tsconfig.json            # TypeScript config
│
└── Docs/
    ├── README.md
    ├── QUICKSTART.md
    ├── DESIGN_SYSTEM.md
    ├── ENHANCEMENTS.md
    └── IMPLEMENTATION_SUMMARY.md
```

---

## ❓ FAQ

### Q: How do I change the background color?
A: Edit `app/globals.css` and modify the `body` styles.

### Q: Can I use different fonts?
A: Yes! Edit `app/layout.tsx` to import different Google Fonts.

### Q: How do I add a new page?
A: Create a new folder in `app/` with a `page.tsx` file.

### Q: Why is everything dark?
A: It's designed for dark mode. You can customize in `tailwind.config.ts`.

### Q: Can I use this for production?
A: Yes! It's production-ready out of the box.

### Q: How do I modify animations?
A: Edit `app/globals.css` in the `@keyframes` section.

### Q: Are there more components?
A: Check `DESIGN_SYSTEM.md` for all available components.

### Q: Can I deploy to other platforms?
A: Yes! It's a Next.js app, so it works anywhere.

---

## 🔥 Pro Tips

1. **Use `.glass` class** for instant glassmorphism
   ```tsx
   <div className="glass rounded-2xl p-6">...</div>
   ```

2. **Animations are 300ms** for smooth feel
   ```tsx
   className="transition-smooth"  // 300ms ease-out
   ```

3. **Responsive grid is built-in**
   ```tsx
   <div className="grid-responsive">  {/* 3→2→1 */}
   ```

4. **Mobile nav is automatic**
   ```tsx
   <MobileNav />  {/* Hidden on desktop */}
   ```

5. **Skeleton loaders for loading states**
   ```tsx
   <SkeletonCard />  {/* Animated shimmer */}
   ```

6. **Animated numbers for stats**
   ```tsx
   <AnimatedNumber value={12345} />  {/* Counts up */}
   ```

---

## 🎓 Learn More

### Recommended Reading Order
1. **This file** - Getting started (5 min)
2. **README.md** - Overview (10 min)
3. **QUICKSTART.md** - Component patterns (15 min)
4. **DESIGN_SYSTEM.md** - Complete reference (30 min)

---

## 🆘 Troubleshooting

### Issue: Styles not loading
**Solution**: Restart dev server (`Ctrl+C`, then `pnpm dev`)

### Issue: Components not found
**Solution**: Make sure imports use `@/components/...` path

### Issue: Mobile nav not showing
**Solution**: It's hidden on desktop. Use DevTools mobile view to test.

### Issue: Colors look wrong
**Solution**: Check tailwind.config.ts color values

### Issue: Animations not smooth
**Solution**: Check for `animate-none` or missing `transition-smooth` class

---

## 🎉 You're Ready!

Start building with your premium crypto tracker:

```bash
pnpm dev     # Start development
# Edit components in the `components/` folder
# Edit styles in `app/globals.css`
# Update colors in `tailwind.config.ts`
# Visit http://localhost:3000 to see changes
```

**Happy building!** 🚀

---

## 📞 Need Help?

1. Check **QUICKSTART.md** for common patterns
2. Read **DESIGN_SYSTEM.md** for component documentation
3. Look at existing components for examples
4. Check component JSDoc comments

---

**Built with Next.js 16 • React 19 • Tailwind CSS 4 • Premium Design** ✨
