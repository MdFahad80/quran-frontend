'use client'

import { useState, useCallback } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import AyahCard from '@/components/AyahCard'
import { AyahCardSkeleton } from '@/components/ui/Loader'
import Button from '@/components/ui/Button'

const PAGE_SIZE = 20

export default function SurahClient({ surah, error }) {
  const router = useRouter()
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  const loadMore = useCallback(() => {
    setVisibleCount(c => Math.min(c + PAGE_SIZE, surah?.ayahs?.length ?? 0))
  }, [surah])

  if (error) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <div className="text-4xl">⚠️</div>
        <h2 className="text-xl font-bold text-[var(--text-primary)]">Failed to load Surah</h2>
        <p className="text-sm text-[var(--text-muted)]">{error}</p>
        <Button variant="gold" onClick={() => router.back()}>Go Back</Button>
      </div>
    )
  }

  const ayahsToShow = surah.ayahs.slice(0, visibleCount)
  const hasMore     = visibleCount < surah.ayahs.length
  const prevNum     = surah.number > 1   ? surah.number - 1 : null
  const nextNum     = surah.number < 114 ? surah.number + 1 : null

  return (
    <div className="max-w-3xl mx-auto px-4 md:px-6 pb-24">

      {/* ── Sticky surah header ──────────────────────────── */}
      <div className="sticky top-16 z-30 -mx-4 md:-mx-6 px-4 md:px-6 py-3 bg-[var(--bg-primary)]/95 backdrop-blur-xl border-b border-[var(--border)] mb-6">
        <div className="flex items-center gap-3">
          {/* Back */}
          <button
            onClick={() => router.back()}
            className="p-2 rounded-xl hover:bg-[var(--bg-secondary)] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-all flex-shrink-0"
            aria-label="Back"
          >
            <BackIcon />
          </button>

          {/* Title */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-bold text-[var(--accent)] bg-[var(--accent-light)] px-2 py-0.5 rounded-full">
                {surah.number}
              </span>
              <h1 className="text-base font-bold text-[var(--text-primary)] truncate">
                {surah.name_en}
              </h1>
              <span className="text-[var(--text-muted)] text-xs hidden sm:inline">
                · {surah.total_ayahs} verses
              </span>
            </div>
          </div>

          {/* Arabic name */}
          <div
            className="text-xl text-[var(--accent)] flex-shrink-0"
            style={{ fontFamily: 'Amiri, serif', direction: 'rtl' }}
          >
            {surah.name_ar}
          </div>
        </div>
      </div>

      {/* ── Bismillah (all surahs except Al-Tawbah #9) ── */}
      {surah.number !== 9 && (
        <div className="text-center py-8 mb-6 animate-fade-in">
          <div
            className="text-3xl md:text-4xl text-[var(--accent)]"
            style={{ fontFamily: 'Amiri, serif', direction: 'rtl', lineHeight: 2 }}
          >
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </div>
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-[var(--accent)]/40 to-transparent mx-auto mt-4" />
        </div>
      )}

      {/* ── Ayah list ─────────────────────────────────── */}
      <div className="space-y-3">
        {ayahsToShow.map((ayah, i) => (
          <AyahCard
            key={ayah.ayah_number}
            ayah={ayah}
            style={{ animationDelay: `${Math.min(i * 25, 400)}ms` }}
          />
        ))}

        {/* Skeletons while more are "lazy loading" */}
        {hasMore && (
          <>
            <AyahCardSkeleton />
            <AyahCardSkeleton />
          </>
        )}
      </div>

      {/* ── Load more ─────────────────────────────────── */}
      {hasMore && (
        <div className="mt-6 text-center">
          <Button variant="ghost" onClick={loadMore} className="px-8">
            Load more · {surah.ayahs.length - visibleCount} remaining
          </Button>
        </div>
      )}

      {/* ── Surah navigation ─────────────────────────── */}
      {!hasMore && (
        <div className="mt-10 pt-8 border-t border-[var(--border)] flex items-center justify-between gap-4 animate-fade-in">
          {prevNum ? (
            <Link href={`/surah/${prevNum}`} className="flex-1">
              <div className="btn-ghost flex items-center gap-2 justify-center py-3 rounded-xl text-sm font-medium">
                <BackIcon />
                Surah {prevNum}
              </div>
            </Link>
          ) : <div className="flex-1" />}

          <Link href="/" className="flex-shrink-0">
            <Button variant="icon" className="px-4 py-2 rounded-xl border border-[var(--border)] text-xs text-[var(--text-muted)]">
              All Surahs
            </Button>
          </Link>

          {nextNum ? (
            <Link href={`/surah/${nextNum}`} className="flex-1">
              <div className="btn-ghost flex items-center gap-2 justify-center py-3 rounded-xl text-sm font-medium">
                Surah {nextNum}
                <ForwardIcon />
              </div>
            </Link>
          ) : <div className="flex-1" />}
        </div>
      )}
    </div>
  )
}

const BackIcon    = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
const ForwardIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
