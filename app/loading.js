import { Spinner } from '@/components/ui/Loader'

export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
      <Spinner size={40} />
      <p className="text-sm text-[var(--text-muted)] animate-pulse font-medium">Loading…</p>
    </div>
  )
}
