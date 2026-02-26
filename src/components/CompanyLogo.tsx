'use client'

import Image from 'next/image'
import { useState } from 'react'

interface CompanyLogoProps {
  name: string
  shortName: string
  logo?: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizeMap = {
  sm: { container: 'w-8 h-8', text: 'text-[9px]', img: 24 },
  md: { container: 'w-10 h-10', text: 'text-[10px]', img: 32 },
  lg: { container: 'w-14 h-14', text: 'text-xs', img: 48 },
}

// Generate a consistent color from the company name
function nameToColor(name: string): string {
  const colors = [
    '#09344f', '#007da5', '#004668', '#0d2d44',
    '#1a5276', '#2e86c1', '#1b4f72', '#154360',
  ]
  let hash = 0
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash)
  }
  return colors[Math.abs(hash) % colors.length]
}

export default function CompanyLogo({ name, shortName, logo, size = 'md', className = '' }: CompanyLogoProps) {
  const [imgError, setImgError] = useState(false)
  const s = sizeMap[size]

  if (!logo || imgError) {
    return (
      <div
        className={`${s.container} rounded-md flex items-center justify-center font-semibold text-white ${s.text} ${className}`}
        style={{ backgroundColor: nameToColor(name) }}
        title={name}
      >
        {shortName.slice(0, 3).toUpperCase()}
      </div>
    )
  }

  return (
    <div className={`${s.container} relative rounded-md overflow-hidden bg-white flex items-center justify-center ${className}`} title={name}>
      <Image
        src={logo}
        alt={name}
        width={s.img}
        height={s.img}
        className="object-contain p-0.5"
        onError={() => setImgError(true)}
      />
    </div>
  )
}
