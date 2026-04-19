'use client'

import { useState } from 'react'
import Navbar from '@/components/Navbar'
import SettingsSidebar from '@/components/SettingsSidebar'

export default function ClientShell({ children }) {
  const [settingsOpen, setSettingsOpen] = useState(false)

  return (
    <>
      <Navbar onSettingsToggle={() => setSettingsOpen(o => !o)} />
      <SettingsSidebar open={settingsOpen} onClose={() => setSettingsOpen(false)} />
      <main className="min-h-screen">
        {children}
      </main>
    </>
  )
}
