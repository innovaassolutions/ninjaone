'use client'

import { UserCheck, TrendingUp, Award, Clock } from 'lucide-react'
import SectionContainer from './SectionContainer'

const strengths = [
  {
    icon: UserCheck,
    text: '15+ years building APAC channel partnerships (HPE, VMware, QLogic, Monitor ERP)',
  },
  {
    icon: TrendingUp,
    text: 'Deep enterprise infrastructure partner network (HP, IBM, Dell, VMware ecosystems)',
  },
  {
    icon: Award,
    text: 'Proven methodology for building channel from zero',
  },
  {
    icon: Clock,
    text: 'Track record: Monitor ERP -- 4x revenue growth in 48 months',
  },
]

const timelineSteps = [
  {
    year: 'Year 1',
    label: 'Market entry, first partner recruited',
    multiplier: '1x',
    progress: 25,
  },
  {
    year: 'Year 2',
    label: '2x revenue, channel framework established',
    multiplier: '2x',
    progress: 50,
  },
  {
    year: 'Year 3',
    label: '3x revenue, multi-country expansion',
    multiplier: '3x',
    progress: 75,
  },
  {
    year: 'Year 4',
    label: '4x revenue, self-sustaining channel engine',
    multiplier: '4x',
    progress: 100,
  },
]

export default function ContactsGap() {
  return (
    <SectionContainer id="contacts-gap" dark>
      {/* Section title */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-[#04FF88] mb-3">
          <UserCheck className="w-4 h-4" />
          Transparent Acknowledgment
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          The Contacts Gap
        </h2>
      </div>

      {/* Honest callout box */}
      <div className="max-w-3xl mx-auto mb-14">
        <div className="bg-[#0d2d44] border border-white/10 rounded-xl px-8 py-8 md:px-10 md:py-10">
          {/* The admission */}
          <blockquote className="relative mb-8">
            <span
              className="absolute -top-5 left-0 text-6xl font-serif leading-none text-[#04FF88]/40 select-none"
              aria-hidden="true"
            >
              &ldquo;
            </span>
            <p className="text-lg md:text-xl font-medium text-white/90 leading-relaxed italic pl-6">
              I don&apos;t have a pre-built enterprise partner rolodex in Southeast Asia.
            </p>
          </blockquote>

          {/* What I DO have */}
          <div>
            <h3 className="text-lg font-bold text-[#04FF88] mb-5">
              What I DO have:
            </h3>
            <div className="space-y-4">
              {strengths.map((item, idx) => {
                const Icon = item.icon
                return (
                  <div key={idx} className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-[#04FF88]/10 border border-[#04FF88]/20 flex items-center justify-center">
                      <Icon className="w-4 h-4 text-[#04FF88]" />
                    </div>
                    <div className="flex items-center min-h-[2.25rem]">
                      <p className="text-sm md:text-base text-white/80 leading-relaxed">
                        <span className="text-white font-medium">{idx + 1}.</span>{' '}
                        {item.text}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Monitor ERP Journey -- Timeline / Progress Visual */}
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
            The Proof: Monitor ERP Journey
          </h3>
          <p className="text-white/50 text-sm max-w-lg mx-auto">
            From market entry to 4x revenue growth in 48 months -- a repeatable methodology.
          </p>
        </div>

        {/* Horizontal progress bar */}
        <div className="mb-8">
          <div className="relative h-3 bg-white/10 rounded-full overflow-hidden">
            <div
              className="absolute inset-y-0 left-0 rounded-full"
              style={{
                width: '100%',
                background: 'linear-gradient(90deg, #007da5 0%, #04FF88 100%)',
              }}
            />
            {/* Progress markers */}
            {timelineSteps.map((step) => (
              <div
                key={step.year}
                className="absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-[#04FF88] border-[3px] border-[#09344f] shadow-md"
                style={{ left: `${step.progress}%`, transform: 'translate(-50%, -50%)' }}
              />
            ))}
          </div>
        </div>

        {/* Timeline cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {timelineSteps.map((step) => (
            <div
              key={step.year}
              className="bg-[#0d2d44] border border-white/10 rounded-lg p-5 text-center hover:border-[#04FF88]/30 transition-colors"
            >
              {/* Multiplier badge */}
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#04FF88]/10 border border-[#04FF88]/20 mb-3">
                <span className="text-lg font-bold text-[#04FF88]">
                  {step.multiplier}
                </span>
              </div>
              <h4 className="text-sm font-bold text-white mb-1">{step.year}</h4>
              <p className="text-xs text-white/50 leading-relaxed">{step.label}</p>
            </div>
          ))}
        </div>

        {/* Bottom connector line visual */}
        <div className="mt-6 flex items-center justify-center gap-2">
          <div className="h-px flex-1 max-w-[60px] bg-white/20" />
          <TrendingUp className="w-5 h-5 text-[#04FF88]/60" />
          <span className="text-xs text-white/40 font-medium uppercase tracking-wider">
            Repeatable Growth Engine
          </span>
          <TrendingUp className="w-5 h-5 text-[#04FF88]/60" />
          <div className="h-px flex-1 max-w-[60px] bg-white/20" />
        </div>
      </div>
    </SectionContainer>
  )
}
