'use client'

import Image from 'next/image'
import { Shield, MapPin, Calendar, ChevronDown } from 'lucide-react'

export default function Hero() {
  return (
    <section className="hero-gradient relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-bg.jpg"
          alt="Singapore skyline"
          fill
          className="object-cover"
          style={{ opacity: 0.15 }}
          priority
        />
      </div>

      {/* Dark overlay to ensure text readability */}
      <div className="absolute inset-0 z-[1] bg-[#09344f]/40" />

      {/* Main content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        {/* Todd's photo */}
        <div className="fade-in-up mb-8 flex justify-center">
          <div className="relative w-28 h-28 md:w-36 md:h-36 rounded-full overflow-hidden border-[3px] border-[#04FF88]/60 shadow-lg shadow-[#04FF88]/10">
            <Image
              src="/ToddAbraham.jpeg"
              alt="Todd Abraham"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Title */}
        <h1 className="fade-in-up delay-100 text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight mb-4">
          Channel Strategy{' '}
          <span className="text-[#04FF88]">&mdash;</span>{' '}
          <span className="block sm:inline">Southeast Asia</span>
        </h1>

        {/* Subtitle */}
        <p className="fade-in-up delay-200 text-lg md:text-xl text-[#55ebff]/90 font-medium mb-6">
          Prepared for Vic Guerrero, VP Channel APAC
        </p>

        {/* Author line */}
        <div className="fade-in-up delay-300 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm md:text-base text-white/70 mb-10">
          <span className="flex items-center gap-1.5">
            <Shield className="w-4 h-4 text-[#04FF88]/70" />
            Todd Abraham
          </span>
          <span className="hidden sm:inline text-white/30">|</span>
          <span className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-[#04FF88]/70" />
            Singapore
          </span>
          <span className="hidden sm:inline text-white/30">|</span>
          <span className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-[#04FF88]/70" />
            February 2026
          </span>
        </div>

        {/* Confidential badge */}
        <div className="fade-in-up delay-400 inline-block">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest text-white/50 border border-white/15 bg-white/5 backdrop-blur-sm">
            <Shield className="w-3 h-3" />
            Confidential
          </span>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1">
        <span className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-medium">
          Scroll
        </span>
        <ChevronDown className="w-5 h-5 text-[#04FF88]/60 animate-bounce" />
      </div>
    </section>
  )
}
