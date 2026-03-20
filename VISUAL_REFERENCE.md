# Visual Reference Guide

Quick visual guide to all the premium UI elements in your crypto tracker.

---

## 🎨 Color Swatches

### Primary Background
```
#0A0E27 ███████████████████
Deep Navy - Main background
```

### Card Surface  
```
#1A1F3A ███████████████████
Lighter Navy - Card backgrounds
```

### Borders
```
#2D3447 ███████████████████
Subtle Gray - Dividers & borders
```

### Accent Cyan
```
#00D9FF ███████████████████
Electric Cyan - Primary actions
```

### Accent Purple
```
#7C3AED ███████████████████
Vibrant Purple - Secondary actions
```

### Accent Emerald
```
#10B981 ███████████████████
Positive Green - Gains & success
```

### Accent Red
```
#EF4444 ███████████████████
Alert Red - Losses & errors
```

### Text Primary
```
#F5F7FA ███████████████████
Off-White - Main text
```

### Text Secondary
```
#B0B7C0 ███████████████████
Muted Gray - Secondary text
```

---

## 📐 Typography Scale Visual

```
H1 - 3.5rem (56px)
╔══════════════════════════════════════════════════════════════╗
║ This is a Large Heading (Plus Jakarta Sans, Bold)          ║
╚══════════════════════════════════════════════════════════════╝

H2 - 2.25rem (36px)
┌──────────────────────────────────────────────┐
│ Section Heading (Plus Jakarta Sans, Bold)   │
└──────────────────────────────────────────────┘

H3 - 1.5rem (24px)
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃ Subsection (Plus Jakarta Sans, Semibold) ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

Body - 0.9375rem (15px)
This is body text. It uses Inter font for clean readability.
It's used for most content throughout the application.
Lorem ipsum dolor sit amet, consectetur adipiscing elit.

Small - 0.875rem (14px)
Small text for captions and helper text

Micro - 0.75rem (12px)
Tiny text for labels
```

---

## 🎭 Component Visuals

### Stat Card
```
╔════════════════════════════════════════════════════════╗
║                                                        ║
║  Portfolio Value                        [WALLET ICON]  ║
║                                                        ║
║  $245,680.50                                          ║
║  ↑ +12.5% vs last week                               ║
║                                                        ║
╚════════════════════════════════════════════════════════╝
    ↑ Hovers up with glow effect
```

### Crypto Card
```
╔════════════════════════════════════════════════════════╗
║ [ICON] Bitcoin                              ★ Favorite ║
║        Bitcoin                                         ║
║                                                        ║
║ Price                                                  ║
║ $45,230.50                                            ║
║                                                        ║
║ ▁▂▃▄▅▆▇▆▅▄▃▂▁    (Mini chart area)                  ║
║                                                        ║
║ ────────────────────────────────────                   ║
║ 24h Change                    ↑ +2.45%               ║
║                                                        ║
╚════════════════════════════════════════════════════════╝
    ↑ Hovers with lift & glow
```

### Glass Card (Glassmorphism)
```
╔════════════════════════════════════════════════════════╗
║ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░║
║ ░  Glass Effect                                   ░░░│
║ ░  Blur + Transparency + Cyan Border             ░░░│
║ ░                                                  ░░░│
║ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░║
└────────────────────────────────────────────────────────┘
     Subtle shadow beneath
     Glows on hover (cyan/purple)
```

### Chart Section
```
╔════════════════════════════════════════════════════════╗
║ Portfolio Value                                        ║
║ Your portfolio performance over time                   ║
║                                                        ║
║   █████                                               ║
║  ███████                                              ║
║ █████████                                             ║
║███████████━━━                                         ║
║━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━     ║
║ Jan  Feb  Mar  Apr  May  Jun                          ║
║                                                        ║
║ ─ Portfolio  ─ Trend                                  ║
║                                                        ║
╚════════════════════════════════════════════════════════╝
     ↑ Smooth gradient area chart
     Interactive tooltip on hover
```

### Buttons

```
Primary Button (Cyan gradient):
╔────────────────────────╗
║ Buy Crypto             ║  ← Glows on hover
╚────────────────────────╝
  Scales up on hover

Secondary Button (Glass):
╔────────────────────────═
║ Secondary Action       │  ← Cyan text
╚────────────────────────┘
  Darkens on hover

Ghost Button:
  Cancel  ← Simple, no background

Tertiary Button (Muted):
╔────────────────────────╗
║ Additional Action      ║
╚────────────────────────╝
  Darker on hover
```

---

## 🎪 Animation Examples

### Hover Animation (Cards)
```
Normal State:
╔════════════════════════╗
║ Card Content           ║
╚════════════════════════╝

Hover State (translateY + Scale):
     ╔════════════════════════╗
     ║ Card Content           ║  ← Moves up
     ╚════════════════════════╝
     ↑ scale-[1.02] + stronger shadow
```

### Loading Shimmer
```
╔════════════════════════════════════╗
║ ▒▒▒▒▒░░░░▒▒▒▒▒░░░░▒▒▒▒▒░░░░▒▒▒ ║  ← Shimmer
║ ▒▒▒▒▒░░░░▒▒▒▒▒░░░░▒▒▒▒▒░░░░▒▒▒ ║     animation
║ ▒▒▒▒▒░░░░▒▒▒▒▒░░░░▒▒▒▒▒░░░░▒▒▒ ║     left to right
╚════════════════════════════════════╝
```

### Staggered Animation
```
Card 1:  ▬▬▬▬► Fade in + Slide up (0.0s delay)
Card 2:  ▬▬▬▬▬▬► Fade in + Slide up (0.1s delay)
Card 3:  ▬▬▬▬▬▬▬▬► Fade in + Slide up (0.2s delay)
Card 4:  ▬▬▬▬▬▬▬▬▬▬► Fade in + Slide up (0.3s delay)
```

---

## 📱 Responsive Layout

### Desktop (3 Columns)
```
┌─────────────────────────────────────────────┐
│ [Crypto 1] [Crypto 2] [Crypto 3]            │
│ [Crypto 4] [Crypto 5] [Crypto 6]            │
└─────────────────────────────────────────────┘
```

### Tablet (2 Columns)
```
┌─────────────────────────────────┐
│ [Crypto 1] [Crypto 2]           │
│ [Crypto 3] [Crypto 4]           │
│ [Crypto 5] [Crypto 6]           │
└─────────────────────────────────┘
```

### Mobile (1 Column)
```
┌──────────────────┐
│ [Crypto 1]       │
│ [Crypto 2]       │
│ [Crypto 3]       │
│ [Crypto 4]       │
│ [Crypto 5]       │
│ [Crypto 6]       │
├──────────────────┤
│ [Bottom Nav Bar] │  ← Mobile only
└──────────────────┘
```

---

## 🎨 Gradient Examples

### Cyan Gradient Background
```
┌─────────────────────────────────┐
│ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │
│ ░░░  Light Cyan Overlay  ░░░░░░ │
│ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │
│ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │
└─────────────────────────────────┘
```

### Text Gradient (Cyan → Purple)
```
┌─────────────────────────────────┐
│ Gradient Text Effect             │
│ (Cyan to Purple blend)           │
│ Animated and premium looking     │
└─────────────────────────────────┘
```

---

## ⚡ Animation Timing

### Standard Transitions
```
All interactive elements:  300ms ease-out
└─ Buttons, cards, icons
└─ Smooth but not sluggish
└─ Feels responsive
```

### Entrance Animations
```
Page elements:             500ms ease-out
├─ Fade in + Slide up
├─ Staggered (50-100ms between items)
└─ Creates visual flow
```

### Loading Shimmer
```
Skeleton loaders:          2s infinite
├─ Left-to-right sweep
├─ Color-matched gradients
└─ Subtle and professional
```

---

## 🎯 Hover Effects

### Card Hover
```
Default:
┌─────────┐
│ Card    │  Y = 0, Scale = 1.0, Shadow = soft
└─────────┘

Hover:
  ┌─────────┐
  │ Card    │  Y = -4px, Scale = 1.02, Shadow = strong
  └─────────┘
```

### Button Hover
```
Default:  [ Click Me ]
Hover:    [ Click Me ]  ← Scales 1.05, Glows
Active:   [ Click Me ]  ← Scales 0.95
```

### Icon Hover
```
Default:    [Icon]  Color: Gray
Hover:      [Icon]  Color: Cyan (smooth transition)
```

---

## 📊 Shadow System

### Soft Shadow (Cards)
```
Box Shadow: 0 4px 6px -1px rgba(0,0,0,0.1)
└─ Subtle depth for floating feel
```

### Medium Shadow (Hover)
```
Box Shadow: 0 10px 15px -3px rgba(0,0,0,0.2)
└─ More pronounced on interaction
```

### Deep Shadow (Modals)
```
Box Shadow: 0 20px 25px -5px rgba(0,0,0,0.3)
└─ Strong depth for emphasis
```

### Glow Shadow (Accents)
```
Box Shadow: 0 0 20px rgba(0,217,255,0.3)
└─ Cyan glow effect on hover
```

---

## 🎪 Component Layout Grid

### Desktop View
```
┌─────────────────────────────────────────────────────────┐
│ [Header with search, bells, settings]                   │
├─────────────────────────────────────────────────────────┤
│ Portfolio Overview                                       │
│ ┌────────────┬────────────┬────────────┬────────────┐  │
│ │ Total      │ 24h P/L    │ Assets     │ Daily      │  │
│ │ Portfolio  │ Profit/Loss│ Count      │ Return     │  │
│ └────────────┴────────────┴────────────┴────────────┘  │
├─────────────────────────────────────────────────────────┤
│ Performance                                              │
│ ┌────────────────────────────┬────────────────────────┐ │
│ │ Portfolio Value Chart      │ Top Gainers Chart      │ │
│ │ (Area Chart)               │ (Line Chart)           │ │
│ └────────────────────────────┴────────────────────────┘ │
├─────────────────────────────────────────────────────────┤
│ Your Assets                            [+ Add Asset]    │
│ ┌────────────┬────────────┬────────────┐              │
│ │ BTC        │ ETH        │ SOL        │              │
│ │ Bitcoin    │ Ethereum   │ Solana     │              │
│ ├────────────┼────────────┼────────────┤              │
│ │ ADA        │ XRP        │ DOT        │              │
│ │ Cardano    │ Ripple     │ Polkadot   │              │
│ └────────────┴────────────┴────────────┘              │
├─────────────────────────────────────────────────────────┤
│ Quick Actions                                            │
│ ┌────────────┬────────────┬────────────┐              │
│ │ Buy Crypto │ Sell Ass   │ Transfer   │              │
│ └────────────┴────────────┴────────────┘              │
└─────────────────────────────────────────────────────────┘
```

### Mobile View
```
┌─────────────────────────┐
│ [Header]                │
├─────────────────────────┤
│ Portfolio Stats         │
│ [Card 1]                │
│ [Card 2]                │
│ [Card 3]                │
│ [Card 4]                │
├─────────────────────────┤
│ Charts                  │
│ [Chart 1]               │
│ [Chart 2]               │
├─────────────────────────┤
│ Assets                  │
│ [Asset 1]               │
│ [Asset 2]               │
│ [Asset 3]               │
│ [Asset 4]               │
│ [Asset 5]               │
│ [Asset 6]               │
├─────────────────────────┤
│ Quick Actions           │
│ [Buy] [Sell] [Transfer] │
├─────────────────────────┤
│ [Mobile Nav Bar]        │ ← Sticky at bottom
└─────────────────────────┘
```

---

## 🎨 Design Token Summary

| Category | Token | Value |
|----------|-------|-------|
| **Colors** | Background | #0A0E27 |
| | Surface | #1A1F3A |
| | Accent Cyan | #00D9FF |
| | Accent Purple | #7C3AED |
| **Typography** | H1 Size | 3.5rem |
| | H2 Size | 2.25rem |
| | Body Size | 0.9375rem |
| **Spacing** | Card Padding | 1.5rem |
| | Section Gap | 2rem |
| **Animation** | Standard Duration | 300ms |
| | Easing | ease-out |
| **Shadows** | Soft | 4px 6px |
| | Medium | 10px 15px |
| | Deep | 20px 25px |
| **Border Radius** | Default | 1rem |
| | Large | 1.5rem |

---

**This visual reference shows the premium design system in action.**

For more details, see DESIGN_SYSTEM.md 📚
