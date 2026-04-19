'use client'

export function Spinner({ size = 24 }) {
  return (
    <svg
      width={size} height={size}
      viewBox="0 0 24 24"
      className="animate-spin text-[var(--accent)]"
      fill="none"
    >
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="31.4" strokeDashoffset="10" strokeLinecap="round" />
    </svg>
  )
}

export function SurahCardSkeleton() {
  return (
    <div className="card-base p-5 space-y-3">
      <div className="flex items-center gap-3">
        <div className="skeleton w-10 h-10 rounded-full" />
        <div className="flex-1 space-y-2">
          <div className="skeleton h-4 w-3/4 rounded" />
          <div className="skeleton h-3 w-1/2 rounded" />
        </div>
      </div>
      <div className="skeleton h-8 w-full rounded" />
    </div>
  )
}

export function AyahCardSkeleton() {
  return (
    <div className="card-base p-6 space-y-4">
      <div className="skeleton h-3 w-16 rounded ml-auto" />
      <div className="space-y-2 text-right">
        <div className="skeleton h-8 w-full rounded ml-auto" />
        <div className="skeleton h-8 w-4/5 rounded ml-auto" />
      </div>
      <div className="space-y-2 pt-2 border-t border-[var(--border)]">
        <div className="skeleton h-4 w-full rounded" />
        <div className="skeleton h-4 w-3/4 rounded" />
      </div>
    </div>
  )
}

export function PageLoader() {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-4">
      <Spinner size={36} />
      <p className="text-[var(--text-muted)] text-sm animate-pulse">Loading…</p>
    </div>
  )
}
