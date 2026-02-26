interface SectionContainerProps {
  id?: string
  children: React.ReactNode
  dark?: boolean
  className?: string
}

export default function SectionContainer({ id, children, dark = false, className = '' }: SectionContainerProps) {
  return (
    <section
      id={id}
      className={`py-16 md:py-24 px-4 sm:px-6 lg:px-8 ${
        dark ? 'bg-ninja-navy text-white' : 'bg-ninja-light text-ninja-navy'
      } ${className}`}
    >
      <div className="max-w-6xl mx-auto">
        {children}
      </div>
    </section>
  )
}
