'use client'

import { Search, Rocket, TrendingUp, Target, CheckCircle } from 'lucide-react'
import SectionContainer from './SectionContainer'
import { timelinePhases, phaseColors } from '@/data/timeline'

// ---------------------------------------------------------------------------
// Map icon name string to Lucide component
// ---------------------------------------------------------------------------
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Search,
  Rocket,
  TrendingUp,
}

// ===========================================================================
// Timeline Component -- 90-Day Launch Plan
// ===========================================================================
export default function Timeline() {
  return (
    <SectionContainer id="timeline">
      {/* Section heading */}
      <div className="text-center mb-14">
        <div className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-[#007da5] mb-3">
          <Target className="w-4 h-4" />
          90-Day Launch Plan
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-ninja-navy">
          Three Phases to Channel Traction
        </h2>
      </div>

      {/* Timeline container */}
      <div className="relative">
        {/* Connecting line (desktop only) */}
        <div className="hidden md:block absolute top-[72px] left-[16.67%] right-[16.67%] h-[3px] rounded-full bg-gradient-to-r from-[#007da5] via-[#55ebff] to-[#04FF88] z-0" />

        {/* Phase cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-5 relative z-10">
          {timelinePhases.map((phase) => {
            const IconComponent = iconMap[phase.icon]
            const color = phaseColors[phase.color] || '#007da5'

            return (
              <div
                key={phase.phase}
                className="bg-white rounded-xl border border-ninja-border shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-shadow"
              >
                {/* Color header bar */}
                <div
                  className="h-1.5"
                  style={{ backgroundColor: color }}
                />

                {/* Phase indicator + icon */}
                <div className="px-5 pt-5 pb-3 flex items-center gap-3">
                  <div
                    className="w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${color}15` }}
                  >
                    {IconComponent && (
                      <IconComponent
                        className="w-5 h-5"
                        {...{ style: { color } } as React.SVGAttributes<SVGSVGElement>}
                      />
                    )}
                  </div>
                  <div>
                    <span
                      className="text-[11px] font-bold uppercase tracking-widest"
                      style={{ color }}
                    >
                      Phase {phase.phase}
                    </span>
                    <p className="text-xs text-ninja-navy/50 font-medium">
                      {phase.days}
                    </p>
                  </div>
                </div>

                {/* Title */}
                <div className="px-5 pb-3">
                  <h3 className="text-base font-bold text-ninja-navy leading-snug">
                    {phase.title}
                  </h3>
                </div>

                {/* Goals list */}
                <div className="px-5 pb-4 flex-1">
                  <ul className="space-y-2">
                    {phase.goals.map((goal, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle
                          className="w-3.5 h-3.5 flex-shrink-0 mt-0.5"
                          style={{ color }}
                        />
                        <span className="text-xs text-ninja-navy/70 leading-relaxed">
                          {goal}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* KPI badges */}
                <div className="px-5 pb-5 pt-2 border-t border-ninja-border mt-auto">
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-ninja-navy/30 mb-2">
                    Key Results
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {phase.kpis.map((kpi, i) => (
                      <span
                        key={i}
                        className="inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                        style={{
                          backgroundColor: `${color}12`,
                          color,
                          border: `1px solid ${color}30`,
                        }}
                      >
                        {kpi}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </SectionContainer>
  )
}
