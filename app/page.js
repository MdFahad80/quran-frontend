import { fetchAllSurahs } from '@/lib/api'
import HomeClient from './HomeClient'

export const metadata = {
  title: 'Quran Web App — Read the Holy Quran',
  description: 'Browse all 114 Surahs of the Holy Quran with Arabic text and English translations.',
}

// SSG: fetch at build time
export default async function HomePage() {
  let surahs = []
  let error  = null

  try {
    surahs = await fetchAllSurahs()
  } catch (err) {
    error = err.message
  }

  return <HomeClient surahs={surahs} error={error} />
}
