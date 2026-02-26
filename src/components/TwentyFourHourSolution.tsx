'use client'

import { Clock, Phone, Network, ArrowRight, CheckCircle, Zap } from 'lucide-react'
import SectionContainer from './SectionContainer'

const timelineActions = [
  {
    step: 1,
    text: 'Activated Hari Bhullar (SVP International Sales, FireMon)',
    icon: Phone,
  },
  {
    step: 2,
    text: 'Got operator-level intelligence on SEA distribution landscape',
    icon: Network,
  },
  {
    step: 3,
    text: 'Identified the transactional vs. VAD distinction critical for strategy',
    icon: CheckCircle,
  },
  {
    step: 4,
    text: 'Mapped three regional VADs: M.Tech, Netpoleon, Westcon-Comstor',
    icon: Network,
  },
  {
    step: 5,
    text: 'Secured warm introductions into all three organizations',
    icon: Zap,
  },
  {
    step: 6,
    text: 'Mapped heavy-hitter partners across all 5 countries (30+ organizations)',
    icon: Network,
  },
  {
    step: 7,
    text: 'Discovered Pacific Tech is already NinjaOne partner AND distributes FireMon',
    icon: CheckCircle,
  },
]

export default function TwentyFourHourSolution() {
  return (
    <SectionContainer id="twenty-four-hour-solution">
      {/* Section title */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-[#007da5] mb-3">
          <Clock className="w-4 h-4" />
          Speed of Execution
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-ninja-navy">
          The 24-Hour Solution
        </h2>
      </div>

      {/* Day 1 --> 24 Hours --> Day 2 visual timeline */}
      <div className="max-w-3xl mx-auto mb-14">
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          {/* Day 1 Call */}
          <div className="flex-shrink-0 bg-[#09344f] text-white rounded-xl px-5 py-4 text-center shadow-md min-w-[100px] sm:min-w-[130px]">
            <Phone className="w-5 h-5 text-[#04FF88] mx-auto mb-1" />
            <p className="text-xs font-semibold uppercase tracking-wider text-white/60 mb-0.5">
              Day 1
            </p>
            <p className="text-sm font-bold">Call</p>
          </div>

          {/* Connecting arrow + 24 Hours badge */}
          <div className="flex-1 flex items-center">
            <div className="flex-1 h-px bg-gradient-to-r from-[#09344f] to-[#04FF88]" />
            <div className="flex-shrink-0 mx-2 sm:mx-4 bg-[#04FF88] text-[#09344f] rounded-full px-4 py-2 sm:px-6 sm:py-3 text-center shadow-lg">
              <Clock className="w-5 h-5 mx-auto mb-0.5" />
              <p className="text-xs sm:text-sm font-extrabold whitespace-nowrap">24 Hours</p>
            </div>
            <div className="flex-1 h-px bg-gradient-to-r from-[#04FF88] to-[#09344f]" />
          </div>

          {/* Day 2 Call */}
          <div className="flex-shrink-0 bg-[#09344f] text-white rounded-xl px-5 py-4 text-center shadow-md min-w-[100px] sm:min-w-[130px]">
            <Phone className="w-5 h-5 text-[#04FF88] mx-auto mb-1" />
            <p className="text-xs font-semibold uppercase tracking-wider text-white/60 mb-0.5">
              Day 2
            </p>
            <p className="text-sm font-bold">Call</p>
          </div>
        </div>
      </div>

      {/* What happened in 24 hours */}
      <div className="max-w-3xl mx-auto mb-14">
        <h3 className="text-lg md:text-xl font-bold text-ninja-navy mb-6 text-center">
          What Happened in Those 24 Hours
        </h3>

        <div className="space-y-3">
          {timelineActions.map((action) => {
            const Icon = action.icon
            return (
              <div
                key={action.step}
                className="flex items-start gap-4 bg-white rounded-lg border border-ninja-border shadow-sm px-5 py-4 hover:border-[#007da5]/30 transition-colors"
              >
                {/* Step number */}
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#09344f] flex items-center justify-center">
                  <span className="text-xs font-bold text-[#04FF88]">
                    {action.step}
                  </span>
                </div>
                {/* Icon */}
                <div className="flex-shrink-0 mt-0.5">
                  <Icon className="w-4 h-4 text-[#007da5]" />
                </div>
                {/* Text */}
                <p className="text-sm md:text-base text-ninja-navy/80 leading-relaxed">
                  {action.text}
                </p>
              </div>
            )
          })}
        </div>
      </div>

      {/* Key message callout */}
      <div className="max-w-2xl mx-auto mb-14">
        <div className="text-center bg-[#09344f] rounded-xl px-8 py-7 md:px-10 md:py-8 shadow-md">
          <Zap className="w-6 h-6 text-[#04FF88] mx-auto mb-3" />
          <p className="text-lg md:text-xl font-bold text-white leading-relaxed">
            &ldquo;This isn&apos;t a rolodex.{' '}
            <span className="text-[#04FF88]">This is how you build one.</span>&rdquo;
          </p>
        </div>
      </div>

      {/* Connection diagram */}
      <div className="max-w-3xl mx-auto">
        <h3 className="text-lg font-bold text-ninja-navy mb-6 text-center">
          The Connection Already Exists
        </h3>

        <div className="flex items-center justify-center gap-0 flex-wrap sm:flex-nowrap">
          {/* Hari Bhullar (FireMon) */}
          <div className="bg-white border-2 border-[#007da5] rounded-lg px-5 py-4 text-center shadow-sm min-w-[140px]">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#007da5] mb-0.5">
              FireMon
            </p>
            <p className="text-sm font-bold text-ninja-navy">Hari Bhullar</p>
            <p className="text-[11px] text-ninja-navy/50 mt-0.5">
              SVP Intl Sales
            </p>
          </div>

          {/* Arrow */}
          <div className="flex items-center px-2 py-3 sm:py-0">
            <div className="hidden sm:block w-8 h-px bg-[#04FF88]" />
            <ArrowRight className="w-5 h-5 text-[#04FF88] flex-shrink-0" />
          </div>

          {/* Pacific Tech */}
          <div className="bg-[#04FF88]/10 border-2 border-[#04FF88] rounded-lg px-5 py-4 text-center shadow-sm min-w-[140px]">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#04FF88] mb-0.5">
              Key Link
            </p>
            <p className="text-sm font-bold text-ninja-navy">Pacific Tech</p>
            <p className="text-[11px] text-ninja-navy/50 mt-0.5">
              Distributes FireMon
            </p>
          </div>

          {/* Arrow */}
          <div className="flex items-center px-2 py-3 sm:py-0">
            <div className="hidden sm:block w-8 h-px bg-[#04FF88]" />
            <ArrowRight className="w-5 h-5 text-[#04FF88] flex-shrink-0" />
          </div>

          {/* NinjaOne */}
          <div className="bg-white border-2 border-[#09344f] rounded-lg px-5 py-4 text-center shadow-sm min-w-[140px]">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#09344f] mb-0.5">
              Already Connected
            </p>
            <p className="text-sm font-bold text-ninja-navy">NinjaOne</p>
            <p className="text-[11px] text-ninja-navy/50 mt-0.5">
              Existing Partner
            </p>
          </div>
        </div>

        {/* Annotation */}
        <div className="mt-4 flex items-center justify-center gap-2">
          <div className="h-px flex-1 max-w-[40px] bg-ninja-border" />
          <CheckCircle className="w-4 h-4 text-[#04FF88]" />
          <span className="text-xs text-ninja-navy/40 font-medium">
            Pacific Tech is already a NinjaOne partner AND distributes FireMon
          </span>
          <div className="h-px flex-1 max-w-[40px] bg-ninja-border" />
        </div>
      </div>
    </SectionContainer>
  )
}
