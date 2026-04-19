'use client'

import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'quran-app-settings'

const DEFAULTS = {
  darkMode:       false,
  arabicFont:     'amiri',        // 'amiri' | 'scheherazade'
  arabicFontSize: 30,             // px
  transFontSize:  16,             // px
  showTranslation: true,
}

function applySettings(settings) {
  if (typeof document === 'undefined') return

  // Dark mode
  document.documentElement.classList.toggle('dark', settings.darkMode)

  // CSS custom properties → instant apply without re-render
  document.documentElement.style.setProperty('--arabic-size', `${settings.arabicFontSize}px`)
  document.documentElement.style.setProperty('--trans-size', `${settings.transFontSize}px`)
}

export function useSettings() {
  const [settings, setSettings] = useState(DEFAULTS)
  const [mounted, setMounted]   = useState(false)

  // Hydrate from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const parsed = { ...DEFAULTS, ...JSON.parse(stored) }
        setSettings(parsed)
        applySettings(parsed)
      } else {
        applySettings(DEFAULTS)
      }
    } catch {
      applySettings(DEFAULTS)
    }
    setMounted(true)
  }, [])

  const update = useCallback((key, value) => {
    setSettings(prev => {
      const next = { ...prev, [key]: value }
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)) } catch {}
      applySettings(next)
      return next
    })
  }, [])

  const toggle = useCallback((key) => {
    setSettings(prev => {
      const next = { ...prev, [key]: !prev[key] }
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)) } catch {}
      applySettings(next)
      return next
    })
  }, [])

  const reset = useCallback(() => {
    setSettings(DEFAULTS)
    try { localStorage.removeItem(STORAGE_KEY) } catch {}
    applySettings(DEFAULTS)
  }, [])

  return { settings, update, toggle, reset, mounted }
}
