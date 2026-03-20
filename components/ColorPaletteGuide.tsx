'use client'

/**
 * Color Palette Guide
 * This component serves as a visual reference for the premium color system
 * Used for documentation and design consistency
 */

export function ColorPaletteGuide() {
  const colors = [
    { name: 'Background', hex: '#0A0E27', usage: 'Main background' },
    { name: 'Surface', hex: '#1A1F3A', usage: 'Card backgrounds' },
    { name: 'Border', hex: '#2D3447', usage: 'Subtle dividers' },
    { name: 'Accent Cyan', hex: '#00D9FF', usage: 'Primary actions' },
    { name: 'Accent Purple', hex: '#7C3AED', usage: 'Secondary emphasis' },
    { name: 'Accent Emerald', hex: '#10B981', usage: 'Positive trends' },
    { name: 'Accent Red', hex: '#EF4444', usage: 'Losses, decline' },
    { name: 'Text Primary', hex: '#F5F7FA', usage: 'Main text' },
    { name: 'Text Secondary', hex: '#B0B7C0', usage: 'Muted text' },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-text-primary mb-6">Color Palette</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {colors.map((color) => (
            <div key={color.hex} className="glass rounded-2xl p-6">
              <div
                className="w-full h-32 rounded-xl mb-4 border border-white/10"
                style={{ backgroundColor: color.hex }}
              />
              <h3 className="text-lg font-semibold text-text-primary mb-1">
                {color.name}
              </h3>
              <p className="text-sm text-text-secondary mb-3">{color.hex}</p>
              <p className="text-xs text-text-secondary">{color.usage}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-xl font-bold text-text-primary">Typography Scale</h3>
        <div className="glass rounded-2xl p-6 space-y-6">
          <div>
            <p className="text-3xl font-bold text-text-primary">H1 - 3.5rem Bold</p>
            <p className="text-xs text-text-secondary">Plus Jakarta Sans</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-text-primary">H2 - 2.25rem Bold</p>
            <p className="text-xs text-text-secondary">Plus Jakarta Sans</p>
          </div>
          <div>
            <p className="text-xl font-semibold text-text-primary">H3 - 1.5rem Semibold</p>
            <p className="text-xs text-text-secondary">Plus Jakarta Sans</p>
          </div>
          <div>
            <p className="text-base text-text-primary">Body - 0.9375rem Regular</p>
            <p className="text-xs text-text-secondary">Inter</p>
          </div>
          <div>
            <p className="text-sm text-text-primary">Small - 0.875rem Regular</p>
            <p className="text-xs text-text-secondary">Inter</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-xl font-bold text-text-primary">Component Examples</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass rounded-2xl p-6">
            <h4 className="text-sm font-semibold text-text-secondary mb-4">Glassmorphic Card</h4>
            <div className="glass-lg rounded-2xl p-4 border border-glass">
              <p className="text-text-primary">Content inside glass effect</p>
            </div>
          </div>

          <div className="glass rounded-2xl p-6">
            <h4 className="text-sm font-semibold text-text-secondary mb-4">Gradient Text</h4>
            <p className="gradient-text text-2xl font-bold">Gradient Effect</p>
          </div>

          <div className="glass rounded-2xl p-6">
            <h4 className="text-sm font-semibold text-text-secondary mb-4">Color Variations</h4>
            <div className="space-y-2">
              <div className="bg-gradient-cyan rounded-lg p-3">
                <p className="text-text-primary text-sm">Cyan Gradient</p>
              </div>
              <div className="bg-gradient-purple rounded-lg p-3">
                <p className="text-text-primary text-sm">Purple Gradient</p>
              </div>
              <div className="bg-gradient-emerald rounded-lg p-3">
                <p className="text-text-primary text-sm">Emerald Gradient</p>
              </div>
            </div>
          </div>

          <div className="glass rounded-2xl p-6">
            <h4 className="text-sm font-semibold text-text-secondary mb-4">Hover Effects</h4>
            <button className="w-full glass rounded-lg px-4 py-3 text-accent-cyan font-medium hover:shadow-glow-cyan hover:-translate-y-1 transition-smooth">
              Hover Me
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
