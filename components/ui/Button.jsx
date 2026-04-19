'use client'
import clsx from 'clsx'

const variants = {
  gold:    'btn-gold text-white',
  ghost:   'btn-ghost',
  icon:    'p-2 rounded-xl transition-all duration-200 hover:bg-[var(--accent-light)] hover:text-[var(--accent)] text-[var(--text-secondary)]',
  danger:  'bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 rounded-xl px-4 py-2 transition-all',
}

export default function Button({ variant = 'gold', className, children, ...props }) {
  return (
    <button
      className={clsx(variants[variant], 'inline-flex items-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed', className)}
      {...props}
    >
      {children}
    </button>
  )
}
