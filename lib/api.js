import axios from 'axios'

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://quran-backend-q2sb.onrender.com'

const api = axios.create({
  baseURL: `${BASE_URL}/api`,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
})

// Consistent error extraction
const handleError = (err) => {
  const message =
    err?.response?.data?.message ||
    err?.message ||
    'An unexpected error occurred'
  throw new Error(message)
}

/** GET /api/surahs — all 114 surahs */
export async function fetchAllSurahs() {
  try {
    const { data } = await api.get('/surahs')
    return data.data
  } catch (err) {
    handleError(err)
  }
}

/** GET /api/surahs/:number — single surah with ayahs */
export async function fetchSurahByNumber(number) {
  try {
    const { data } = await api.get(`/surahs/${number}`)
    return data.data
  } catch (err) {
    handleError(err)
  }
}

/** GET /api/ayahs/search?q=keyword&page=1&limit=30 */
export async function searchAyahs(query, page = 1, limit = 30) {
  try {
    const { data } = await api.get('/ayahs/search', {
      params: { q: query, page, limit },
    })
    return {
      ayahs: data.data,
      meta: data.meta,
    }
  } catch (err) {
    handleError(err)
  }
}

export default api
