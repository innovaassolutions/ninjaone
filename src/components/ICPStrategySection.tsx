'use client'

import { Building2, Zap } from 'lucide-react'
import SectionContainer from './SectionContainer'
import ICPTree from './ICPTree'
import type { TreeNode } from './ICPTree'

/* ------------------------------------------------------------------ */
/*  Tree 1 -- Enterprise & Government Build (Primary)                  */
/* ------------------------------------------------------------------ */
const enterpriseTree: TreeNode = {
  label: 'NinjaOne',
  children: [
    {
      label: 'Enterprise SIs & VARs',
      description: 'primary channel for enterprise/government accounts',
      children: [
        {
          label: 'NCS Group',
          description: 'S$2.84B, #1 IT services in Singapore',
          country: 'SG',
          highlight: '#1 SG',
        },
        {
          label: 'Kyndryl',
          description: 'Global IT infrastructure services',
          country: 'SG',
        },
        {
          label: 'AKATI Sekurity',
          description: '#12 global MSSP, government contracts',
          country: 'MY',
          highlight: '#12 Global',
        },
        {
          label: 'TM One',
          description: 'Telekom Malaysia enterprise arm',
          country: 'MY',
        },
        {
          label: 'MFEC',
          description: 'Largest listed SI in Thailand',
          country: 'TH',
          highlight: '#1 Thai SI',
        },
        {
          label: 'CDG Group',
          description: 'Thai government and enterprise SI',
          country: 'TH',
        },
        {
          label: 'Telkomsigma',
          description: 'Telkom subsidiary, GR71-compliant DCs',
          country: 'ID',
          highlight: 'GR71',
        },
        {
          label: 'Mastersystem Infotama',
          description: 'Indonesian enterprise IT integrator',
          country: 'ID',
        },
        {
          label: 'ePLDT',
          description: 'PLDT Group enterprise arm',
          country: 'PH',
        },
        {
          label: 'Trends & Technologies',
          description: '$123M Filipino enterprise IT',
          country: 'PH',
          highlight: '$123M',
        },
      ],
    },
    {
      label: 'Enterprise MSSPs',
      description: 'managed security partners for government and enterprise',
      children: [
        {
          label: 'Ensign InfoSecurity',
          description: '#1 APAC, #7 global MSSP',
          country: 'SG',
          highlight: '#1 APAC',
        },
        {
          label: 'Lintasarta',
          description: '2,400+ enterprise clients, Indosat subsidiary',
          country: 'ID',
        },
        {
          label: 'Globe Business',
          description: 'First Secureworks MSSP partner in PH/Asia',
          country: 'PH',
        },
      ],
    },
    {
      label: 'Regional VADs',
      description: 'distribution reach into enterprise VARs',
      children: [
        {
          label: 'M.Tech',
          description: '2,000+ partners, SolarWinds APJ DOTY',
          country: 'SG',
          highlight: 'Warm Intro',
        },
        {
          label: 'Netpoleon',
          description: '8 SEA countries, launched CrowdStrike/FireEye',
          country: 'SG',
          highlight: 'Warm Intro',
        },
        {
          label: 'Westcon-Comstor',
          description: 'Vendor incubation, 12,000+ enterprise partners',
          country: 'APAC',
          highlight: 'Warm Intro',
        },
      ],
    },
    {
      label: 'Intune Coexistence Play',
      description: 'enterprise positioning strategy',
      children: [
        {
          label: 'Complement, not compete',
          description: 'Cross-OS patching, multi-tenant management, automation where Intune falls short',
          highlight: 'Strategy',
        },
      ],
    },
    {
      label: 'Target: Mid-market and Enterprise IT / Government',
      children: [
        {
          label: 'KPIs',
          description: 'Enterprise deal size, government logo count, SI-sourced pipeline value',
          highlight: 'KPI',
        },
      ],
    },
  ],
}

/* ------------------------------------------------------------------ */
/*  Tree 2 -- MSP Opportunity (Secondary / Additive)                   */
/* ------------------------------------------------------------------ */
const mspTree: TreeNode = {
  label: 'NinjaOne',
  children: [
    {
      label: 'Niche In-Country VADs',
      description: 'MSP reach through local distributors',
      children: [
        {
          label: 'Pacific Tech',
          description: 'Existing NinjaOne partner, FireMon distributor',
          country: 'SG',
          highlight: 'Existing',
        },
        {
          label: 'SIS Distribution',
          country: 'SG',
        },
        {
          label: 'LinkAxia',
          description: '330+ partners',
          country: 'MY',
        },
        {
          label: 'Spectrum Edge',
          country: 'MY',
        },
        {
          label: 'Nextwave',
          country: 'TH',
        },
        {
          label: 'PAT/Aswindra',
          country: 'ID',
        },
        {
          label: 'ITSDI',
          description: '34+ vendors',
          country: 'PH',
        },
        {
          label: 'IPSYSTEMS',
          country: 'PH',
        },
      ],
    },
    {
      label: 'Transactional Backbone',
      children: [
        {
          label: 'Crayon',
          description: 'Cloud-iQ billing, 3,500+ APAC partners',
          country: 'APAC',
        },
      ],
    },
    {
      label: 'Target: MSPs/MSSPs managing SMB endpoints',
      children: [
        {
          label: 'KPIs',
          description: 'Partner activation rate, MRR growth, endpoint count',
          highlight: 'KPI',
        },
      ],
    },
  ],
}

/* ------------------------------------------------------------------ */
/*  Section Component                                                  */
/* ------------------------------------------------------------------ */
export default function ICPStrategySection() {
  return (
    <SectionContainer id="icp-strategy">
      {/* Section heading */}
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-bold text-ninja-navy mb-2">
          Channel Strategy Trees
        </h2>
        <p className="text-sm md:text-base text-ninja-navy/60 max-w-2xl mx-auto">
          Enterprise and Government is the primary motion. MSP opportunity is additive --
          we bring it along where the channel supports it, but it does not drive the strategy.
        </p>
      </div>

      {/* Two trees side by side on desktop, stacked on mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
        {/* Primary: Enterprise & Government */}
        <div className="rounded-xl border-2 border-[#55ebff]/30 bg-white p-5 md:p-6 shadow-sm">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#55ebff]/10 border border-[#55ebff]/20 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#55ebff] mb-4">
            Primary Focus
          </div>
          <ICPTree
            title="Enterprise & Government Build"
            subtitle="Grow mid-tier into enterprise via SIs, VARs, and distis"
            icon={<Building2 className="w-5 h-5" />}
            accentColor="#55ebff"
            tree={enterpriseTree}
          />
        </div>

        {/* Secondary: MSP Opportunity */}
        <div className="rounded-xl border border-ninja-border bg-white p-5 md:p-6 shadow-sm">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#04FF88]/10 border border-[#04FF88]/20 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#04FF88] mb-4">
            Additive Opportunity
          </div>
          <ICPTree
            title="MSP Volume Engine"
            subtitle="Bring along MSP play where the channel supports it"
            icon={<Zap className="w-5 h-5" />}
            accentColor="#04FF88"
            tree={mspTree}
          />
        </div>
      </div>
    </SectionContainer>
  )
}
