'use client'

import { useRouter } from 'next/navigation'
import Card from '@/components/ui/Card'

export default function SurahCard({ surah, style }) {
  const router = useRouter()

  return (
    <Card
      onClick={() => router.push(`/surah/${surah.number}`)}
      className="p-4 flex items-center gap-4 group"
      style={style}
    >
      {/* Number badge */}
      <div className="relative flex-shrink-0">
        <svg viewBox="0 0 44 44" width="44" height="44" className="text-[var(--accent)] transition-transform group-hover:scale-110 duration-300">
          <polygon
            points="22,2 42,12 42,32 22,42 2,32 2,12"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            opacity="0.6"
          />
          <polygon
            points="22,2 42,12 42,32 22,42 2,32 2,12"
            fill="currentColor"
            opacity="0.07"
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-[var(--accent)]">
          {surah.number}
        </span>
      </div>

      {/* Names */}
      <div className="flex-1 min-w-0">
        <div className="text-sm font-semibold text-[var(--text-primary)] truncate leading-tight">
          {surah.name_en}
        </div>
        <div className="text-xs text-[var(--text-muted)] mt-0.5">
          {surah.total_ayahs} verses
        </div>
      </div>

      {/* Arabic name */}
      <div
        className="text-lg text-[var(--accent)] flex-shrink-0"
        style={{ fontFamily: 'Amiri, serif', direction: 'rtl' }}
      >
        {surah.name_ar}
      </div>
    </Card>
  )
}
