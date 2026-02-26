'use client'

import { ArrowDown, Layers, CreditCard, Network, Building2 } from 'lucide-react'
import SectionContainer from './SectionContainer'

interface PartnerCardProps {
  name: string
  detail?: string
  accent?: string
}

function PartnerCard({ name, detail, accent = '#007da5' }: PartnerCardProps) {
  return (
    <div
      className="rounded-lg border border-white/10 bg-white/[0.06] backdrop-blur-sm px-4 py-3 text-center hover:bg-white/[0.10] transition-colors"
      style={{ borderTopColor: accent, borderTopWidth: 2 }}
    >
      <p className="text-sm font-semibold text-white">{name}</p>
      {detail && (
        <p className="text-[11px] text-white/50 mt-0.5 leading-tight">{detail}</p>
      )}
    </div>
  )
}

interface CountryGroupProps {
  code: string
  partners: string[]
}

function CountryGroup({ code, partners }: CountryGroupProps) {
  return (
    <div className="flex items-center gap-2">
      <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#007da5]/30 border border-[#007da5]/40 flex items-center justify-center text-[10px] font-bold text-[#55ebff] uppercase tracking-wider">
        {code}
      </span>
      <div className="flex flex-wrap gap-1.5">
        {partners.map((p) => (
          <span
            key={p}
            className="inline-block rounded bg-white/[0.06] border border-white/10 px-2.5 py-1 text-xs text-white/80 font-medium"
          >
            {p}
          </span>
        ))}
      </div>
    </div>
  )
}

function FlowArrow({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center gap-1 py-6">
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#04FF88]/70">
        <span>{label}</span>
      </div>
      <div className="flex flex-col items-center">
        <div className="w-px h-6 bg-gradient-to-b from-[#04FF88]/60 to-[#04FF88]/20" />
        <ArrowDown className="w-5 h-5 text-[#04FF88]/60 -mt-1" />
      </div>
    </div>
  )
}

export default function DistributionStrategy() {
  return (
    <SectionContainer id="distribution" dark>
      {/* Section heading */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-[#55ebff] mb-3">
          <Layers className="w-4 h-4" />
          Distribution Architecture
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          Enterprise-Led Channel Engine
        </h2>
        <p className="text-white/50 mt-3 max-w-2xl mx-auto text-sm">
          SIs, VARs, and distributors drive enterprise and government adoption.
          VADs extend reach. Crayon provides the transactional backbone.
        </p>
      </div>

      {/* TOP LAYER: Enterprise SIs & VARs */}
      <div className="relative mb-2">
        <div className="flex items-center gap-2 mb-5">
          <Building2 className="w-4 h-4 text-[#55ebff]" />
          <span className="text-xs font-bold uppercase tracking-widest text-[#55ebff]">
            Enterprise SIs, VARs & MSSPs
          </span>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5 md:p-6 mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
            <CountryGroup code="SG" partners={['NCS Group', 'Kyndryl', 'Ensign InfoSecurity']} />
            <CountryGroup code="MY" partners={['AKATI Sekurity', 'TM One']} />
            <CountryGroup code="TH" partners={['MFEC', 'CDG Group']} />
            <CountryGroup code="ID" partners={['Telkomsigma', 'Mastersystem', 'Lintasarta']} />
            <CountryGroup code="PH" partners={['ePLDT', 'Trends & Tech', 'Globe Business']} />
          </div>
        </div>
      </div>

      {/* MID LAYER: Regional VADs */}
      <div className="relative mb-2">
        <div className="flex items-center gap-2 mb-5">
          <Network className="w-4 h-4 text-[#04FF88]" />
          <span className="text-xs font-bold uppercase tracking-widest text-[#04FF88]">
            Regional VADs -- Distribution Reach
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <PartnerCard name="M.Tech" detail="2,000+ partners, warm intro" accent="#04FF88" />
          <PartnerCard name="Netpoleon" detail="8 SEA countries, warm intro" accent="#55ebff" />
          <PartnerCard name="Westcon-Comstor" detail="12,000+ partners, warm intro" accent="#007da5" />
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5 md:p-6">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-white/40 mb-4">
            Niche In-Country VADs
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
            <CountryGroup code="SG" partners={['Pacific Tech', 'SIS Distribution']} />
            <CountryGroup code="MY" partners={['LinkAxia', 'Spectrum Edge']} />
            <CountryGroup code="TH" partners={['Nextwave']} />
            <CountryGroup code="ID" partners={['PAT / Aswindra']} />
            <CountryGroup code="PH" partners={['ITSDI', 'IPSYSTEMS']} />
          </div>
        </div>
      </div>

      {/* Flow arrows */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-12">
        <FlowArrow label="SIs and VARs close enterprise deals" />
        <FlowArrow label="VADs recruit and enable partners" />
      </div>

      {/* BOTTOM LAYER: Transactional Backbone */}
      <div className="relative">
        <div className="flex items-center gap-2 mb-5">
          <CreditCard className="w-4 h-4 text-[#04FF88]" />
          <span className="text-xs font-bold uppercase tracking-widest text-[#04FF88]">
            Transactional Backbone
          </span>
        </div>

        <div
          className="rounded-xl border border-white/10 bg-white/[0.04] p-6 md:p-8"
          style={{ borderTopColor: '#04FF88', borderTopWidth: 3 }}
        >
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            <div className="flex-shrink-0 w-16 h-16 rounded-lg bg-[#007da5]/20 border border-[#007da5]/30 flex items-center justify-center">
              <CreditCard className="w-7 h-7 text-[#55ebff]" />
            </div>
            <div className="text-center md:text-left">
              <h3 className="text-lg font-bold text-white mb-1">Crayon</h3>
              <p className="text-sm text-white/60 leading-relaxed mb-3">
                Cloud-iQ billing platform handles licensing and cloud consumption management for every partner transaction across the region.
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#04FF88]/10 border border-[#04FF88]/20 px-3 py-1 text-xs font-semibold text-[#04FF88]">
                  Cloud-iQ Billing
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#55ebff]/10 border border-[#55ebff]/20 px-3 py-1 text-xs font-semibold text-[#55ebff]">
                  3,500+ APAC Partners
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionContainer>
  )
}
