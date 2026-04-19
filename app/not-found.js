import Link from 'next/link'
import Button from '@/components/ui/Button'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center gap-6">
      <div
        className="text-8xl font-bold text-[var(--accent)] opacity-20 select-none"
        style={{ fontFamily: 'Amiri, serif' }}
      >
        ٤٠٤
      </div>
      <div className="space-y-2 -mt-4">
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">Page Not Found</h1>
        <p className="text-sm text-[var(--text-muted)]">The page you're looking for doesn't exist.</p>
      </div>
      <Link href="/">
        <Button variant="gold">Back to Home</Button>
      </Link>
    </div>
  )
}
