'use client'

import { useState, useMemo } from 'react'
import SurahCard from '@/components/SurahCard'
import SearchBar from '@/components/SearchBar'

const JUZZ_LABELS = { 1: 'Juz 1', 2: 'Juz 2', 10: 'Juz 10' }

export default function HomeClient({ surahs, error }) {
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    if (!query.trim()) return surahs
    const q = query.toLowerCase()
    return surahs.filter(
      s =>
        s.name_en.toLowerCase().includes(q) ||
        s.name_ar.includes(q) ||
        String(s.number).includes(q)
    )
  }, [surahs, query])

  if (error) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="text-4xl">⚠️</div>
        <h2 className="text-xl font-bold text-[var(--text-primary)]">Failed to load Surahs</h2>
        <p className="text-sm text-[var(--text-muted)] max-w-sm mx-auto">{error}</p>
        <p className="text-xs text-[var(--text-muted)]">Make sure your backend is running at <code className="bg-[var(--bg-secondary)] px-1.5 py-0.5 rounded">{process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}</code></p>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 pb-20">

      {/* ── Hero ──────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-12 pb-10 mb-8">
        {/* Geometric background */}
        <div className="absolute inset-0 geo-bg opacity-60 pointer-events-none" />

        {/* Decorative gold arc */}
        <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full border border-[var(--accent)]/10 pointer-events-none" />
        <div className="absolute -top-8  -right-8  w-40 h-40 rounded-full border border-[var(--accent)]/08 pointer-events-none" />

        <div className="relative text-center space-y-4">
          {/* Bismillah */}
          <div
            className="text-3xl md:text-4xl text-[var(--accent)] mb-2 animate-fade-in"
            style={{ fontFamily: 'Amiri, serif', direction: 'rtl', lineHeight: 1.8 }}
          >
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </div>

          <h1 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)] animate-fade-in">
            The Holy Quran
          </h1>
          <p className="text-[var(--text-muted)] text-sm md:text-base max-w-md mx-auto animate-fade-in">
            114 Surahs · 6,236 Ayahs · Arabic text with English translation
          </p>

          {/* Stats chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2 animate-fade-in">
            {[['114', 'Surahs'], ['6,236', 'Verses'], ['30', "Juz'"]].map(([n, l]) => (
              <div key={l} className="px-3 py-1.5 rounded-full bg-[var(--accent-light)] border border-[var(--accent)]/25 text-xs font-semibold text-[var(--accent)]">
                {n} {l}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Filter bar ───────────────────────────────────── */}
      <div className="mb-6 animate-slide-up">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Filter by surah name or number…"
        />
      </div>

      {/* ── Results count ───────────────────────────────── */}
      {query && (
        <p className="text-sm text-[var(--text-muted)] mb-4 animate-fade-in">
          {filtered.length} {filtered.length === 1 ? 'surah' : 'surahs'} found
        </p>
      )}

      {/* ── Surah grid ──────────────────────────────────── */}
      {filtered.length === 0 ? (
        <EmptyState query={query} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filtered.map((surah, i) => (
            <SurahCard
              key={surah.number}
              surah={surah}
              style={{ animationDelay: `${Math.min(i * 30, 600)}ms` }}
            />
          ))}
        </div>
      )}
    </div>
  )
}

function EmptyState({ query }) {
  return (
    <div className="text-center py-20 space-y-3 animate-fade-in">
      <div
        className="text-5xl text-[var(--text-muted)] opacity-30 mx-auto"
        style={{ fontFamily: 'Amiri, serif' }}
      >
        لا نتائج
      </div>
      <p className="text-[var(--text-primary)] font-semibold">No surahs match "{query}"</p>
      <p className="text-sm text-[var(--text-muted)]">Try the surah name or number</p>
    </div>
  )
}
