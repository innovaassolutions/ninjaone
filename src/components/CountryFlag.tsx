import Image from 'next/image'

interface CountryFlagProps {
  country: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const countryLabels: Record<string, string> = {
  SG: 'Singapore',
  MY: 'Malaysia',
  TH: 'Thailand',
  ID: 'Indonesia',
  PH: 'Philippines',
  APAC: 'Asia-Pacific',
}

const sizeMap = {
  sm: { w: 16, h: 11 },
  md: { w: 24, h: 16 },
  lg: { w: 32, h: 21 },
}

export default function CountryFlag({ country, size = 'md', className = '' }: CountryFlagProps) {
  const s = sizeMap[size]
  const label = countryLabels[country] || country

  if (country === 'APAC') {
    return (
      <span className={`inline-flex items-center justify-center rounded text-[9px] font-semibold bg-ninja-blue text-white px-1.5 py-0.5 ${className}`}>
        APAC
      </span>
    )
  }

  return (
    <Image
      src={`/flags/${country.toLowerCase()}.svg`}
      alt={label}
      width={s.w}
      height={s.h}
      className={`inline-block rounded-sm border border-ninja-border ${className}`}
      title={label}
    />
  )
}
