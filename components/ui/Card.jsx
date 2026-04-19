'use client'
import clsx from 'clsx'

export default function Card({ className, children, onClick, ...props }) {
  return (
    <div
      className={clsx('card-base', onClick && 'cursor-pointer', className)}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  )
}
