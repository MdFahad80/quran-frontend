'use client'

import { useState } from 'react'
import { useSettings } from '@/hooks/useSettings'
import { useBookmarks } from '@/hooks/useBookmarks'
import Button from '@/components/ui/Button'

export default function AyahCard({ ayah, showSurahInfo = false, highlightWord = '', style }) {
  const { settings } = useSettings()
  const { isBookmarked, toggle } = useBookmarks()
  const [copied, setCopied] = useState(false)

  const bookmarked = isBookmarked(ayah.surah_number, ayah.ayah_number)

  const handleCopy = () => {
    const text = `${ayah.arabic_text}\n\n${ayah.translation}\n\n— Surah ${ayah.surah_number}, Ayah ${ayah.ayah_number}`
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  // Highlight keyword in translation
  const highlightedTranslation = highlightWord
    ? ayah.translation.replace(
        new RegExp(`(${highlightWord.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi'),
        '<mark class="highlight">$1</mark>'
      )
    : ayah.translation

  const arabicFontFamily =
    settings.arabicFont === 'scheherazade' ? 'Scheherazade New, serif' : 'Amiri, serif'

  return (
    <div
      className="card-base p-5 md:p-6 space-y-4"
      style={style}
    >
      {/* Top bar */}
      <div className="flex items-center justify-between">
        {/* Ayah number */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[var(--accent-light)] border border-[var(--accent)]/30 flex items-center justify-center">
            <span className="text-xs font-bold text-[var(--accent)]">{ayah.ayah_number}</span>
          </div>
          {showSurahInfo && ayah.surah && (
            <span className="text-xs text-[var(--text-muted)] font-medium">
              {ayah.surah.name_en} · {ayah.surah_number}:{ayah.ayah_number}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1">
          <Button variant="icon" onClick={() => toggle(ayah)} aria-label="Bookmark">
            <BookmarkIcon filled={bookmarked} />
          </Button>
          <Button variant="icon" onClick={handleCopy} aria-label="Copy">
            {copied ? <CheckIcon /> : <CopyIcon />}
          </Button>
        </div>
      </div>

      {/* Arabic text */}
      <p
        className="arabic-text leading-loose"
        style={{ fontFamily: arabicFontFamily }}
      >
        {ayah.arabic_text}
      </p>

      {/* Translation */}
      {settings.showTranslation !== false && (
        <div className="pt-3 border-t border-[var(--border)]">
          <p
            className="translation-text"
            dangerouslySetInnerHTML={{ __html: highlightedTranslation }}
          />
        </div>
      )}
    </div>
  )
}

const BookmarkIcon = ({ filled }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24"
    fill={filled ? 'currentColor' : 'none'}
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    className={filled ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'}
  >
    <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>
  </svg>
)
const CopyIcon  = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
const CheckIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-green-500"><path d="M20 6 9 17l-5-5"/></svg>
