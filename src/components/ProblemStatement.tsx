'use client'

import { AlertTriangle, Users, Building2 } from 'lucide-react'
import SectionContainer from './SectionContainer'
import CompanyLogo from './CompanyLogo'
import CountryFlag from './CountryFlag'
import { existingPartners } from '@/data/partners'

export default function ProblemStatement() {
  return (
    <SectionContainer id="challenge">
      {/* Section title */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-[#007da5] mb-3">
          <AlertTriangle className="w-4 h-4" />
          The Challenge
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-ninja-navy">
          Building an Enterprise Channel From Near-Zero
        </h2>
      </div>

      {/* Vic's quote block */}
      <div className="max-w-3xl mx-auto mb-14">
        <blockquote className="relative bg-white rounded-xl border border-ninja-border shadow-sm px-8 py-8 md:px-10 md:py-10">
          <span
            className="absolute -top-5 left-6 text-6xl font-serif leading-none text-[#04FF88] select-none"
            aria-hidden="true"
          >
            &ldquo;
          </span>
          <p className="text-lg md:text-xl font-medium text-ninja-navy leading-relaxed italic">
            We need someone with existing relationships with the heavy-hitter partners
          </p>
          <footer className="mt-5 text-sm text-ninja-navy/60 font-medium">
            &mdash; Vic Guerrero, VP Channel APAC
          </footer>
        </blockquote>
      </div>

      {/* The Strategic Direction */}
      <div className="mb-14">
        <div className="max-w-3xl mx-auto mb-10">
          <div className="flex items-start gap-4 bg-white border-2 border-[#55ebff]/30 rounded-xl px-6 py-6">
            <div className="flex-shrink-0 mt-0.5">
              <Building2 className="w-5 h-5 text-[#55ebff]" />
            </div>
            <div>
              <p className="text-sm font-semibold text-ninja-navy mb-2">
                The Strategy: Enterprise and Government First
              </p>
              <p className="text-sm text-ninja-navy/70 leading-relaxed">
                Grow the business from mid-tier into the enterprise space, leveraging the
                distributors, VARs, and SIs that can help us get there. If along the way
                there is an MSP play, we bring it along &mdash; but enterprise and government
                is the primary motion.
              </p>
            </div>
          </div>
        </div>

        <div className="text-center mb-8">
          <h3 className="text-xl md:text-2xl font-bold text-ninja-navy mb-2">
            Current State
          </h3>
          <p className="text-ninja-navy/60 max-w-xl mx-auto">
            NinjaOne currently has{' '}
            <span className="font-semibold text-ninja-navy">only 4 partners</span>{' '}
            across 5 countries in Southeast Asia &mdash; and no enterprise-focused
            SI or VAR relationships.
          </p>
        </div>

        {/* Existing partner cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto mb-8">
          {existingPartners.map((partner) => (
            <div
              key={partner.name}
              className="bg-white rounded-lg border border-ninja-border shadow-sm p-5 flex flex-col items-center text-center hover:border-[#007da5]/30 transition-colors"
            >
              <div className="mb-3">
                <CompanyLogo
                  name={partner.name}
                  shortName={partner.shortName}
                  logo={partner.logo}
                  size="lg"
                />
              </div>
              <h4 className="text-sm font-bold text-ninja-navy mb-1">
                {partner.name}
              </h4>
              <div className="flex items-center gap-1.5 mb-2">
                <CountryFlag country={partner.country} size="sm" />
                <span className="text-xs text-ninja-navy/50 font-medium">
                  {partner.country}
                </span>
              </div>
              {partner.highlight && (
                <p className="text-[11px] text-ninja-navy/50 leading-snug">
                  {partner.highlight}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* ManageEngine entrenchment callout */}
        <div className="max-w-2xl mx-auto">
          <div className="flex items-start gap-4 bg-[#09344f]/[0.04] border border-ninja-border rounded-lg px-6 py-5">
            <div className="flex-shrink-0 mt-0.5">
              <Users className="w-5 h-5 text-[#007da5]" />
            </div>
            <div>
              <p className="text-sm font-semibold text-ninja-navy mb-1">
                Incumbent Advantage
              </p>
              <p className="text-sm text-ninja-navy/60 leading-relaxed">
                ManageEngine has{' '}
                <span className="font-semibold text-ninja-navy">18 years of entrenchment</span>{' '}
                in Southeast Asia with deeply established partner relationships, brand
                recognition, and local go-to-market infrastructure across every target market.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* The provocative question */}
      <div className="text-center">
        <div className="inline-block bg-white border border-[#04FF88]/30 rounded-xl shadow-sm px-8 py-6 md:px-10 md:py-7">
          <p className="text-lg md:text-xl font-bold text-ninja-navy leading-relaxed">
            How do you build an enterprise channel from near-zero<br className="hidden sm:inline" />{' '}
            in a region this complex?
          </p>
        </div>
      </div>
    </SectionContainer>
  )
}
