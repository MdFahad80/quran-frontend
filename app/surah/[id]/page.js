import { fetchAllSurahs, fetchSurahByNumber } from '@/lib/api'
import SurahClient from './SurahClient'
import { notFound } from 'next/navigation'

export async function generateMetadata({ params }) {
  try {
    const surah = await fetchSurahByNumber(params.id)
    return {
      title: `${surah.name_en} (${surah.name_ar}) — Surah ${surah.number}`,
      description: `Read Surah ${surah.name_en} with ${surah.total_ayahs} verses in Arabic with English translation.`,
    }
  } catch {
    return { title: 'Surah Not Found' }
  }
}

// Pre-render all 114 surah pages at build time
export async function generateStaticParams() {
  try {
    const surahs = await fetchAllSurahs()
    return surahs.map(s => ({ id: String(s.number) }))
  } catch {
    return []
  }
}

export default async function SurahPage({ params }) {
  const id = parseInt(params.id, 10)

  if (isNaN(id) || id < 1 || id > 114) notFound()

  let surah = null
  let error  = null

  try {
    surah = await fetchSurahByNumber(id)
  } catch (err) {
    error = err.message
  }

  if (!surah && !error) notFound()

  return <SurahClient surah={surah} error={error} />
}
