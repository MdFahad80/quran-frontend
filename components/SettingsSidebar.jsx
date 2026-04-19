'use client'

import { useSettings } from '@/hooks/useSettings'
import Button from '@/components/ui/Button'

const FONTS = [
  { id: 'amiri',         label: 'Amiri',          sample: 'بِسْمِ اللَّهِ' },
  { id: 'scheherazade',  label: 'Scheherazade',   sample: 'بِسْمِ اللَّهِ' },
]

export default function SettingsSidebar({ open, onClose }) {
  const { settings, update, toggle, reset } = useSettings()

  return (
    <>
      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      {/* Panel */}
      <aside
        className={`fixed top-0 right-0 z-50 h-full w-80 bg-[var(--bg-card)] border-l border-[var(--border)] shadow-2xl flex flex-col sidebar-panel ${open ? '' : 'closed'}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border)]">
          <div>
            <h2 className="font-bold text-[var(--text-primary)] text-base">Settings</h2>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">Saved automatically</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-[var(--bg-secondary)] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-all"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-7">

          {/* Dark mode */}
          <Section label="Appearance">
            <ToggleRow
              label="Dark Mode"
              icon={<MoonIcon />}
              active={settings.darkMode}
              onToggle={() => toggle('darkMode')}
            />
            <ToggleRow
              label="Show Translation"
              icon={<TransIcon />}
              active={settings.showTranslation}
              onToggle={() => toggle('showTranslation')}
            />
          </Section>

          {/* Arabic font */}
          <Section label="Arabic Font">
            <div className="grid grid-cols-1 gap-3">
              {FONTS.map(font => (
                <button
                  key={font.id}
                  onClick={() => update('arabicFont', font.id)}
                  className={`p-3 rounded-xl border text-right transition-all ${
                    settings.arabicFont === font.id
                      ? 'border-[var(--accent)] bg-[var(--accent-light)]'
                      : 'border-[var(--border)] hover:border-[var(--accent)]/50'
                  }`}
                >
                  <div
                    className="text-xl text-[var(--text-primary)] mb-1"
                    style={{ fontFamily: font.id === 'amiri' ? 'Amiri, serif' : 'Scheherazade New, serif' }}
                  >
                    {font.sample}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-semibold ${settings.arabicFont === font.id ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'}`}>
                      {font.label}
                    </span>
                    {settings.arabicFont === font.id && <CheckIcon />}
                  </div>
                </button>
              ))}
            </div>
          </Section>

          {/* Arabic font size */}
          <Section label="Arabic Font Size">
            <SliderRow
              min={22} max={48} step={2}
              value={settings.arabicFontSize}
              onChange={v => update('arabicFontSize', v)}
              display={`${settings.arabicFontSize}px`}
            />
            <div
              className="text-right text-[var(--text-primary)] mt-2 p-3 bg-[var(--bg-secondary)] rounded-xl border border-[var(--border)]"
              style={{
                fontSize: `${settings.arabicFontSize}px`,
                fontFamily: settings.arabicFont === 'amiri' ? 'Amiri, serif' : 'Scheherazade New, serif',
                lineHeight: 1.8,
                direction: 'rtl',
              }}
            >
              بِسْمِ اللَّهِ
            </div>
          </Section>

          {/* Translation font size */}
          <Section label="Translation Font Size">
            <SliderRow
              min={12} max={22} step={1}
              value={settings.transFontSize}
              onChange={v => update('transFontSize', v)}
              display={`${settings.transFontSize}px`}
            />
            <p
              className="text-[var(--text-secondary)] mt-2 p-3 bg-[var(--bg-secondary)] rounded-xl border border-[var(--border)]"
              style={{ fontSize: `${settings.transFontSize}px`, lineHeight: 1.7 }}
            >
              In the name of Allah, the Entirely Merciful.
            </p>
          </Section>
        </div>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-[var(--border)]">
          <Button variant="ghost" className="w-full justify-center text-sm" onClick={reset}>
            Reset to Defaults
          </Button>
        </div>
      </aside>
    </>
  )
}

function Section({ label, children }) {
  return (
    <div>
      <h3 className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)] mb-3">{label}</h3>
      <div className="space-y-2">{children}</div>
    </div>
  )
}

function ToggleRow({ label, icon, active, onToggle }) {
  return (
    <div className="flex items-center justify-between p-3 rounded-xl border border-[var(--border)] hover:border-[var(--accent)]/50 transition-all">
      <div className="flex items-center gap-2.5 text-[var(--text-secondary)]">
        {icon}
        <span className="text-sm font-medium text-[var(--text-primary)]">{label}</span>
      </div>
      <button
        onClick={onToggle}
        className={`relative w-11 h-6 rounded-full transition-colors ${active ? 'bg-[var(--accent)]' : 'bg-[var(--border)]'}`}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${active ? 'translate-x-5' : 'translate-x-0'}`}
        />
      </button>
    </div>
  )
}

function SliderRow({ min, max, step, value, onChange, display }) {
  return (
    <div className="flex items-center gap-3">
      <input
        type="range"
        min={min} max={max} step={step}
        value={value}
        onChange={e => onChange(Number(e.target.value))}
        className="flex-1"
      />
      <span className="text-xs font-mono font-bold text-[var(--accent)] w-12 text-right">{display}</span>
    </div>
  )
}

const CloseIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
const MoonIcon  = () => <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
const TransIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6"/></svg>
const CheckIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--accent)]"><path d="M20 6 9 17l-5-5"/></svg>
