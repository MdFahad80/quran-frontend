'use client'

import { useState, useEffect, useCallback } from 'react'

const KEY = 'quran-bookmarks'

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState([])

  useEffect(() => {
    try {
      const stored = localStorage.getItem(KEY)
      if (stored) setBookmarks(JSON.parse(stored))
    } catch {}
  }, [])

  const save = (bms) => {
    setBookmarks(bms)
    try { localStorage.setItem(KEY, JSON.stringify(bms)) } catch {}
  }

  const isBookmarked = useCallback(
    (surah_number, ayah_number) =>
      bookmarks.some(b => b.surah_number === surah_number && b.ayah_number === ayah_number),
    [bookmarks]
  )

  const toggle = useCallback((ayah) => {
    setBookmarks(prev => {
      const exists = prev.some(
        b => b.surah_number === ayah.surah_number && b.ayah_number === ayah.ayah_number
      )
      const next = exists
        ? prev.filter(b => !(b.surah_number === ayah.surah_number && b.ayah_number === ayah.ayah_number))
        : [...prev, ayah]
      try { localStorage.setItem(KEY, JSON.stringify(next)) } catch {}
      return next
    })
  }, [])

  return { bookmarks, isBookmarked, toggle }
}
