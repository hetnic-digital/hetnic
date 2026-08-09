'use client'
import { useId } from 'react'

interface LogoMarkProps {
  className?: string
  size?: number
}

/** Hexagonal 3D "E" brand mark — works in light and dark themes */
export default function LogoMark({ className = '', size = 40 }: LogoMarkProps) {
  const uid = useId().replace(/:/g, '')
  const face = `hetnic-face-${uid}`
  const right = `hetnic-right-${uid}`
  const top = `hetnic-top-${uid}`

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={face} x1="12" y1="8" x2="58" y2="72" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3b82f6" />
          <stop offset="0.55" stopColor="#6366f1" />
          <stop offset="1" stopColor="#7c3aed" />
        </linearGradient>
        <linearGradient id={right} x1="48" y1="16" x2="72" y2="64" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2563eb" />
          <stop offset="1" stopColor="#5b21b6" />
        </linearGradient>
        <linearGradient id={top} x1="20" y1="4" x2="60" y2="28" gradientUnits="userSpaceOnUse">
          <stop stopColor="#60a5fa" />
          <stop offset="1" stopColor="#818cf8" />
        </linearGradient>
      </defs>
      <path d="M40 6L66 21V51L40 66L14 51V21L40 6Z" fill={`url(#${face})`} />
      <path d="M66 21L40 6V66L66 51V21Z" fill={`url(#${right})`} opacity="0.55" />
      <path d="M14 21L40 6L66 21L40 30L14 21Z" fill={`url(#${top})`} opacity="0.45" />
      <path
        d="M26 26H52V32.5H33.5V35.5H48V42H33.5V45H52V51.5H26V26Z"
        fill="#ffffff"
        fillOpacity="0.96"
      />
    </svg>
  )
}
