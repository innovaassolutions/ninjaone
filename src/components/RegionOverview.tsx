'use client'

import { Globe, BarChart3, Shield, Award } from 'lucide-react'
import SectionContainer from './SectionContainer'
import CountryFlag from './CountryFlag'

const countries = [
  {
    code: 'SG',
    name: 'Singapore',
    maturity: 'Advanced',
    mspLandscape: 'Mature, concentrated',
    regulatory: 'Standard',
    key: 'Regional HQ hub, premium enterprise pricing',
    enterprisePlay: 'Government smart nation initiatives, financial services',
  },
  {
    code: 'MY',
    name: 'Malaysia',
    maturity: 'Growing',
    mspLandscape: 'Emerging, fragmented',
    regulatory: 'PDPA compliance',
    key: 'Government-linked enterprise opportunities',
    enterprisePlay: 'Government GLCs, telco-driven enterprise IT',
  },
  {
    code: 'TH',
    name: 'Thailand',
    maturity: 'Growing',
    mspLandscape: 'Early-stage',
    regulatory: 'PDPA 2019',
    key: 'Large enterprise SI dominance',
    enterprisePlay: 'Conglomerate-driven IT modernization',
  },
  {
    code: 'ID',
    name: 'Indonesia',
    maturity: 'Nascent but massive',
    mspLandscape: 'Very early',
    regulatory: 'GR71 data residency',
    key: 'Largest market, GR71 compliance critical',
    enterprisePlay: 'State-owned enterprises, telco subsidiaries',
  },
  {
    code: 'PH',
    name: 'Philippines',
    maturity: 'Growing',
    mspLandscape: 'Emerging',
    regulatory: 'DPA 2012',
    key: 'BPO-driven IT demand, English-speaking',
    enterprisePlay: 'BPO enterprise IT, telco-led managed services',
  },
]

const competitorBars = [
  { name: 'ManageEngine', width: 95, color: '#E8282B', note: '18 years, deeply entrenched' },
  { name: 'ConnectWise', width: 45, color: '#FF6D00', note: 'Growing APAC footprint' },
  { name: 'Kaseya/Datto', width: 40, color: '#0066CC', note: 'Post-acquisition expansion' },
  { name: 'N-able', width: 35, color: '#00A4EF', note: 'SolarWinds legacy channel' },
  { name: 'NinjaOne', width: 10, color: '#04FF88', note: 'Greenfield opportunity' },
]

export default function RegionOverview() {
  return (
    <SectionContainer id="region" dark>
      {/* Section heading */}
      <div className="text-center mb-14">
        <div className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-[#55ebff] mb-3">
          <Globe className="w-4 h-4" />
          Southeast Asia
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          Five Markets, One Strategy
        </h2>
        <p className="text-white/50 mt-3 max-w-xl mx-auto text-sm">
          Each market has unique enterprise and government dynamics that shape the channel approach.
        </p>
      </div>

      {/* Country Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-16">
        {countries.map((c) => (
          <div
            key={c.code}
            className="rounded-xl border border-white/10 bg-white/[0.04] p-5 hover:bg-white/[0.07] transition-colors"
          >
            <div className="flex items-center gap-2 mb-4">
              <CountryFlag country={c.code} size="md" />
              <h3 className="text-sm font-bold text-white">{c.name}</h3>
            </div>
            <div className="space-y-2.5 text-[11px]">
              <div>
                <span className="text-white/40 uppercase tracking-wider font-semibold">Maturity</span>
                <p className="text-white/80 mt-0.5">{c.maturity}</p>
              </div>
              <div>
                <span className="text-white/40 uppercase tracking-wider font-semibold">Regulatory</span>
                <p className="text-white/80 mt-0.5">{c.regulatory}</p>
              </div>
              <div>
                <span className="text-white/40 uppercase tracking-wider font-semibold">Enterprise Play</span>
                <p className="text-[#55ebff]/80 mt-0.5 font-medium">{c.enterprisePlay}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Competitive Landscape */}
      <div className="mb-16">
        <div className="flex items-center gap-2 mb-6">
          <BarChart3 className="w-4 h-4 text-[#55ebff]" />
          <h3 className="text-lg font-bold text-white">Competitive Entrenchment in SEA</h3>
        </div>
        <div className="space-y-3 max-w-3xl">
          {competitorBars.map((comp) => (
            <div key={comp.name} className="flex items-center gap-4">
              <span className="text-xs font-semibold text-white/80 w-28 text-right flex-shrink-0">
                {comp.name}
              </span>
              <div className="flex-1 h-7 bg-white/[0.05] rounded-full overflow-hidden relative">
                <div
                  className="h-full rounded-full transition-all duration-1000 ease-out flex items-center px-3"
                  style={{ width: `${comp.width}%`, backgroundColor: comp.color }}
                >
                  {comp.width > 30 && (
                    <span className="text-[10px] font-semibold text-white/90 whitespace-nowrap">
                      {comp.note}
                    </span>
                  )}
                </div>
                {comp.width <= 30 && (
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-medium text-white/50">
                    {comp.note}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* NinjaOne Differentiators */}
      <div className="rounded-xl border-2 border-[#04FF88]/30 bg-[#04FF88]/[0.04] p-6 md:p-8">
        <div className="flex items-center gap-2 mb-5">
          <Shield className="w-5 h-5 text-[#04FF88]" />
          <h3 className="text-lg font-bold text-white">
            NinjaOne Differentiators for Enterprise
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Award, label: '#1 on G2', detail: 'Across 14 categories' },
            { icon: Shield, label: '98% CSAT', detail: 'Industry-leading satisfaction' },
            { icon: Shield, label: 'FedRAMP Authorized', detail: 'Enterprise-grade compliance' },
            { icon: Globe, label: 'Multi-Tenant', detail: 'Built for partner-led deployment' },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3">
              <item.icon className="w-4 h-4 text-[#04FF88] mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-bold text-white">{item.label}</p>
                <p className="text-[11px] text-white/50">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-5 text-sm text-white/60 italic border-t border-white/10 pt-4">
          &ldquo;A foundational security and IT operations platform&rdquo; &mdash; positioned
          as the enterprise standard, not just an MSP tool.
        </p>
      </div>
    </SectionContainer>
  )
}
