'use client'
import Link from 'next/link'

interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
  showTagline?: boolean
  showImage?: boolean
  href?: string
  className?: string
  onClick?: () => void
}

const markSizes = {
  sm: 44,
  md: 64,
  lg: 86,
}

const textSizes = {
  sm: 'text-lg',
  md: 'text-xl lg:text-2xl',
  lg: 'text-2xl lg:text-3xl',
}

export default function Logo({
  size = 'md',
  showTagline = false,
  showImage = true,
  href = '/',
  className = '',
  onClick,
}: LogoProps) {
  const px = markSizes[size]

  const content = (
    <div className={`flex items-center gap-0 group ${className} bg-transparent`}>
      {showImage && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src="/images/logo/Hetnick logo.png"
          alt="Hetnic"
          width={px}
          height={px}
          className="shrink-0 object-contain"
          style={{ 
            width: px, 
            height: px, 
            display: 'block',
            backgroundColor: 'transparent !important'
          }}
          decoding="async"
        />
      )}
      <div className="flex flex-col gap-0.5 min-w-0">
        <span className={`font-black tracking-tight leading-none ${textSizes[size]}`}>
          <span className="text-text-primary">Hetnic</span>
        </span>
        {showTagline && (
          <span className="hidden lg:block text-[10px] lg:text-xs text-text-muted tracking-widest uppercase font-medium">
            Building Digital Solutions
          </span>
        )}
      </div>
    </div>
  )

  if (!href) {
    return content
  }

  return (
    <Link href={href} onClick={onClick} className="inline-flex items-center shrink-0">
      {content}
    </Link>
  )
}