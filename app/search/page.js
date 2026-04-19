'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { searchAyahs } from '@/lib/api'
import SearchBar from '@/components/SearchBar'
import AyahCard from '@/components/AyahCard'
import { AyahCardSkeleton, Spinner } from '@/components/ui/Loader'
import Button from '@/components/ui/Button'

const DEBOUNCE_MS = 300
const LIMIT = 20

export default function SearchPage() {
  const [query,   setQuery]   = useState('')
  const [debouncedQ, setDQ]   = useState('')
  const [results, setResults] = useState([])
  const [meta,    setMeta]    = useState(null)
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState(null)
  const [page,    setPage]    = useState(1)
  const [loadingMore, setLoadingMore] = useState(false)

  const timerRef = useRef(null)

  // Debounce input
  useEffect(() => {
    clearTimeout(timerRef.current)
    if (!query.trim()) {
      setDQ('')
      setResults([])
      setMeta(null)
      setPage(1)
      return
    }
    timerRef.current = setTimeout(() => {
      setDQ(query.trim())
      setPage(1)
    }, DEBOUNCE_MS)
    return () => clearTimeout(timerRef.current)
  }, [query])

  // Fetch on debounced query change
  useEffect(() => {
    if (!debouncedQ) return

    const run = async () => {
      setLoading(true)
      setError(null)
      setResults([])
      try {
        const { ayahs, meta } = await searchAyahs(debouncedQ, 1, LIMIT)
        setResults(ayahs)
        setMeta(meta)
        setPage(1)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    run()
  }, [debouncedQ])

  // Load more (pagination)
  const loadMore = useCallback(async () => {
    if (!debouncedQ || loadingMore) return
    const nextPage = page + 1
    setLoadingMore(true)
    try {
      const { ayahs } = await searchAyahs(debouncedQ, nextPage, LIMIT)
      setResults(prev => [...prev, ...ayahs])
      setPage(nextPage)
    } catch {}
    finally { setLoadingMore(false) }
  }, [debouncedQ, page, loadingMore])

  const hasMore    = meta && results.length < meta.total
  const hasResults = results.length > 0
  const searched   = debouncedQ.length > 0

  return (
    <div className="max-w-3xl mx-auto px-4 md:px-6 pb-24">

      {/* ── Page header ──────────────────────────────── */}
      <div className="pt-8 pb-6 space-y-1">
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">Search Ayahs</h1>
        <p className="text-sm text-[var(--text-muted)]">
          Search across English translations of 6,236 verses
        </p>
      </div>

      {/* ── Search input ─────────────────────────────── */}
      <div className="sticky top-16 z-20 py-3 bg-[var(--bg-primary)]/95 backdrop-blur-xl -mx-4 px-4 md:-mx-6 md:px-6 border-b border-[var(--border)] mb-6">
        <SearchBar
          value={query}
          onChange={setQuery}
          autoFocus
          placeholder="Search by word or phrase…  e.g. 'mercy', 'guidance'"
        />
      </div>

      {/* ── States ───────────────────────────────────── */}

      {/* Idle / no query */}
      {!searched && !loading && (
        <IdleState />
      )}

      {/* Loading */}
      {loading && (
        <div className="space-y-3 animate-fade-in">
          {[...Array(4)].map((_, i) => <AyahCardSkeleton key={i} />)}
        </div>
      )}

      {/* Error */}
      {error && !loading && (
        <div className="text-center py-16 space-y-3 animate-fade-in">
          <div className="text-4xl">⚠️</div>
          <p className="font-semibold text-[var(--text-primary)]">Search failed</p>
          <p className="text-sm text-[var(--text-muted)]">{error}</p>
        </div>
      )}

      {/* No results */}
      {searched && !loading && !error && hasResults === false && (
        <NoResults query={debouncedQ} />
      )}

      {/* Results */}
      {!loading && hasResults && (
        <>
          {/* Result count */}
          <div className="flex items-center justify-between mb-4 animate-fade-in">
            <p className="text-sm text-[var(--text-muted)]">
              <span className="font-semibold text-[var(--text-primary)]">{meta?.total}</span> results for
              {' '}<span className="text-[var(--accent)] font-semibold">"{debouncedQ}"</span>
            </p>
            <span className="text-xs text-[var(--text-muted)]">
              Showing {results.length} of {meta?.total}
            </span>
          </div>

          <div className="space-y-3">
            {results.map((ayah, i) => (
              <AyahCard
                key={`${ayah.surah_number}-${ayah.ayah_number}`}
                ayah={ayah}
                showSurahInfo
                highlightWord={debouncedQ}
                style={{ animationDelay: `${Math.min(i * 30, 300)}ms` }}
              />
            ))}
          </div>

          {/* Load more */}
          {hasMore && (
            <div className="mt-6 text-center">
              <Button
                variant="ghost"
                onClick={loadMore}
                disabled={loadingMore}
                className="px-8 gap-2"
              >
                {loadingMore
                  ? <><Spinner size={16} /> Loading…</>
                  : `Load more · ${meta.total - results.length} remaining`
                }
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  )
}

function IdleState() {
  const suggestions = ['mercy', 'guidance', 'paradise', 'prayer', 'patience', 'believers', 'forgiveness']
  return (
    <div className="py-12 text-center space-y-6 animate-fade-in">
      <div
        className="text-5xl text-[var(--accent)] opacity-25 mx-auto select-none"
        style={{ fontFamily: 'Amiri, serif' }}
      >
        اقرأ
      </div>
      <div className="space-y-1">
        <p className="font-semibold text-[var(--text-primary)]">Search the Holy Quran</p>
        <p className="text-sm text-[var(--text-muted)]">Type a word or phrase to search English translations</p>
      </div>
      <div className="flex flex-wrap justify-center gap-2 max-w-sm mx-auto">
        {suggestions.map(s => (
          <span
            key={s}
            className="px-3 py-1.5 rounded-full bg-[var(--bg-secondary)] border border-[var(--border)] text-xs text-[var(--text-muted)] cursor-pointer hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all"
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  )
}

function NoResults({ query }) {
  return (
    <div className="text-center py-16 space-y-3 animate-fade-in">
      <div
        className="text-5xl text-[var(--text-muted)] opacity-20 mx-auto select-none"
        style={{ fontFamily: 'Amiri, serif' }}
      >
        لا نتائج
      </div>
      <p className="font-semibold text-[var(--text-primary)]">No results for "{query}"</p>
      <p className="text-sm text-[var(--text-muted)]">Try different keywords or check your spelling</p>
    </div>
  )
}
