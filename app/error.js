'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import Button from '@/components/ui/Button'

export default function Error({ error, reset }) {
  useEffect(() => { console.error(error) }, [error])

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center gap-6">
      {/* Decorative icon */}
      <div className="w-20 h-20 rounded-full bg-[var(--accent-light)] border border-[var(--accent)]/30 flex items-center justify-center">
        <span className="text-3xl">⚠️</span>
      </div>

      <div className="space-y-2 max-w-md">
        <h2 className="text-xl font-bold text-[var(--text-primary)]">Something went wrong</h2>
        <p className="text-sm text-[var(--text-muted)] leading-relaxed">
          {error?.message || 'An unexpected error occurred. Please try again.'}
        </p>
      </div>

      <div className="flex items-center gap-3">
        <Button variant="gold" onClick={reset}>Try Again</Button>
        <Link href="/">
          <Button variant="ghost">Go Home</Button>
        </Link>
      </div>
    </div>
  )
}
