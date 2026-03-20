'use client'

export function SkeletonCard() {
  return (
    <div className="glass rounded-2xl p-6 space-y-4">
      <div 
        className="h-8 bg-gradient-to-r from-bg-muted via-accent-cyan/10 to-bg-muted rounded-lg animate-shimmer"
        style={{
          backgroundSize: '1000px 100%',
        }}
      />
      <div className="space-y-2">
        <div 
          className="h-4 bg-gradient-to-r from-bg-muted via-accent-cyan/10 to-bg-muted rounded-lg animate-shimmer"
          style={{
            backgroundSize: '1000px 100%',
            animationDelay: '0.1s',
          }}
        />
        <div 
          className="h-4 w-2/3 bg-gradient-to-r from-bg-muted via-accent-cyan/10 to-bg-muted rounded-lg animate-shimmer"
          style={{
            backgroundSize: '1000px 100%',
            animationDelay: '0.2s',
          }}
        />
      </div>
    </div>
  )
}

export function SkeletonText() {
  return (
    <div className="space-y-2">
      <div 
        className="h-4 bg-gradient-to-r from-bg-muted via-accent-cyan/10 to-bg-muted rounded-lg animate-shimmer"
        style={{
          backgroundSize: '1000px 100%',
        }}
      />
      <div 
        className="h-4 w-5/6 bg-gradient-to-r from-bg-muted via-accent-cyan/10 to-bg-muted rounded-lg animate-shimmer"
        style={{
          backgroundSize: '1000px 100%',
          animationDelay: '0.1s',
        }}
      />
    </div>
  )
}

export function SkeletonChart() {
  return (
    <div className="glass rounded-2xl p-6 space-y-4">
      <div 
        className="h-6 w-1/3 bg-gradient-to-r from-bg-muted via-accent-cyan/10 to-bg-muted rounded-lg animate-shimmer"
        style={{
          backgroundSize: '1000px 100%',
        }}
      />
      <div className="h-64 bg-gradient-to-r from-bg-muted via-accent-cyan/10 to-bg-muted rounded-lg animate-shimmer"
        style={{
          backgroundSize: '1000px 100%',
          animationDelay: '0.1s',
        }}
      />
    </div>
  )
}

export function SkeletonGrid({ count = 3 }: { count?: number }) {
  return (
    <div className="grid-responsive">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  )
}
