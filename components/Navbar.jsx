'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useSettings } from '@/hooks/useSettings'
import Button from '@/components/ui/Button'

export default function Navbar({ onSettingsToggle }) {
  const { settings, toggle } = useSettings()
  const pathname = usePathname()
  const router   = useRouter()

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--border)] bg-[var(--bg-primary)]/90 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 md:px-6 h-16">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#c9a84c] to-[#9a7523] flex items-center justify-center shadow-md group-hover:shadow-[var(--shadow-gold)] transition-shadow">
            <span className="text-white text-lg font-bold leading-none" style={{ fontFamily: 'Amiri, serif' }}>ق</span>
          </div>
          <div className="leading-tight">
            <div className="font-bold text-[var(--text-primary)] text-[15px] tracking-tight">Quran</div>
            <div className="text-[10px] text-[var(--accent)] font-semibold tracking-widest uppercase">Web App</div>
          </div>
        </Link>

        {/* Nav links (desktop) */}
        <nav className="hidden md:flex items-center gap-1">
          {[['/', 'Home'], ['/search', 'Search']].map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                pathname === href
                  ? 'bg-[var(--accent-light)] text-[var(--accent)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]'
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-1.5">

          {/* Mobile search */}
          <Button variant="icon" className="md:hidden" onClick={() => router.push('/search')} aria-label="Search">
            <SearchIcon />
          </Button>

          {/* Desktop search */}
          <Button variant="icon" className="hidden md:flex" onClick={() => router.push('/search')} aria-label="Search">
            <SearchIcon />
          </Button>

          {/* Dark mode */}
          <Button variant="icon" onClick={() => toggle('darkMode')} aria-label="Toggle dark mode">
            {settings.darkMode ? <SunIcon /> : <MoonIcon />}
          </Button>

          {/* Settings */}
          <Button variant="icon" onClick={onSettingsToggle} aria-label="Open settings">
            <SettingsIcon />
          </Button>
        </div>
      </div>
    </header>
  )
}

const SearchIcon   = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
const MoonIcon     = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
const SunIcon      = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>
const SettingsIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>
