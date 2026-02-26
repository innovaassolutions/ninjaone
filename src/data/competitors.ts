// =============================================================================
// NinjaOne SEA Channel Strategy — Competitor Data Layer
// =============================================================================

export interface Competitor {
  name: string
  shortName: string
  marketShare?: string
  color: string // Brand color for charts
  description: string
  seaPresence: string
}

// -----------------------------------------------------------------------------
// SEA Competitive Landscape
// -----------------------------------------------------------------------------
export const competitors: Competitor[] = [
  {
    name: 'ManageEngine',
    shortName: 'ME',
    color: '#E8282B',
    description:
      'Zoho subsidiary with 18 years of entrenched presence in Southeast Asia. Competes primarily on price with a broad IT management suite spanning endpoint, helpdesk, and network management.',
    seaPresence:
      '18 years in SEA, deeply entrenched. Local offices in Singapore, Malaysia, and India-based support. Low-cost leader positioning with aggressive channel recruitment.',
    marketShare: 'Dominant in SMB/mid-market SEA',
  },
  {
    name: 'Kaseya / Datto',
    shortName: 'Kaseya',
    color: '#0066CC',
    description:
      'Aggressive M&A strategy consolidating the MSP toolchain (Datto, IT Glue, Unitrends). MSP-focused with bundled pricing and a growing Asia-Pacific push.',
    seaPresence:
      'Growing presence through Datto acquisition. MSP-focused go-to-market with bundled RMM, PSA, and backup. Expanding partner programs in SG and AU.',
    marketShare: 'Growing MSP share post-Datto',
  },
  {
    name: 'N-able',
    shortName: 'N-able',
    color: '#00A4EF',
    description:
      'SolarWinds MSP spinoff with deep MSP heritage. Offers N-central (enterprise RMM) and N-sight (SMB RMM) alongside backup and security products.',
    seaPresence:
      'Moderate SEA presence via SolarWinds legacy channel. Partner base skews toward established MSPs. M.Tech is current APJ distributor.',
    marketShare: 'Moderate MSP segment',
  },
  {
    name: 'ConnectWise',
    shortName: 'CW',
    color: '#FF6D00',
    description:
      'The largest MSP platform globally, offering PSA, RMM (Automate/Command), and cybersecurity management. Thoma Bravo-owned with aggressive growth targets.',
    seaPresence:
      'Largest global MSP platform with growing APAC footprint. Strong PSA/RMM bundle adoption among mature MSPs. Limited direct SEA sales presence.',
    marketShare: 'Largest global MSP platform',
  },
  {
    name: 'Microsoft Intune',
    shortName: 'Intune',
    color: '#00A4EF',
    description:
      'Enterprise endpoint management bundled "free" with Microsoft 365 E3/E5. Increasingly the default choice for organizations already invested in the Microsoft ecosystem.',
    seaPresence:
      'Ubiquitous via Microsoft 365 adoption across SEA enterprises. Perceived as "free" with E3/E5 licensing. Enterprise incumbent that NinjaOne must co-exist with or displace in hybrid scenarios.',
    marketShare: 'Enterprise incumbent via M365',
  },
]

// -----------------------------------------------------------------------------
// NinjaOne (for comparison / positioning)
// -----------------------------------------------------------------------------
export const ninjaOne: Competitor = {
  name: 'NinjaOne',
  shortName: 'Ninja',
  color: '#04FF88',
  description:
    '#1 on G2 across 14 categories with a 98% CSAT score. Cloud-native, single-pane endpoint management platform. FedRAMP authorized, signaling enterprise-grade security and compliance.',
  seaPresence:
    'Early-stage SEA presence with 4 existing partners (SG, PH, ID, APAC). Massive greenfield opportunity to recruit VADs, SIs, and MSSPs across all 5 priority markets.',
  marketShare: '#1 G2 in 14 categories',
}

// -----------------------------------------------------------------------------
// All competitors including NinjaOne for chart rendering
// -----------------------------------------------------------------------------
export const allCompetitors: Competitor[] = [...competitors, ninjaOne]

// -----------------------------------------------------------------------------
// Competitive displacement opportunities
// -----------------------------------------------------------------------------
export interface DisplacementOpportunity {
  target: string
  approach: string
  ninjaAdvantage: string
  priority: 'high' | 'medium' | 'low'
}

export const displacementOpportunities: DisplacementOpportunity[] = [
  {
    target: 'ManageEngine',
    approach:
      'Target frustrated ManageEngine customers dealing with fragmented modules, poor UX, and inconsistent support. Lead with NinjaOne\u2019s unified single-pane experience and superior CSAT.',
    ninjaAdvantage: 'Unified platform, 98% CSAT vs. fragmented module experience',
    priority: 'high',
  },
  {
    target: 'Kaseya / Datto',
    approach:
      'Engage MSPs experiencing Kaseya integration friction post-acquisition. Highlight NinjaOne\u2019s cloud-native architecture and transparent pricing vs. bundled lock-in.',
    ninjaAdvantage: 'Cloud-native simplicity vs. post-M&A integration complexity',
    priority: 'high',
  },
  {
    target: 'Microsoft Intune',
    approach:
      'Position NinjaOne as complementary for cross-OS management (macOS, Linux) and superior patch management. Target hybrid environments where Intune alone is insufficient.',
    ninjaAdvantage: 'Cross-OS support, superior patching, works alongside Intune',
    priority: 'medium',
  },
  {
    target: 'ConnectWise',
    approach:
      'Appeal to MSPs seeking modern UX and faster time-to-value. ConnectWise Automate is powerful but complex; NinjaOne wins on ease of deployment and onboarding speed.',
    ninjaAdvantage: 'Faster onboarding, modern UX, less admin overhead',
    priority: 'medium',
  },
  {
    target: 'N-able',
    approach:
      'Leverage shared distributor relationships (e.g., M.Tech). Offer competitive migration paths for N-able partners looking for a more modern, better-supported platform.',
    ninjaAdvantage: 'Modern cloud-native platform, stronger G2 positioning',
    priority: 'medium',
  },
]

// -----------------------------------------------------------------------------
// Utility: Get competitor by short name
// -----------------------------------------------------------------------------
export function getCompetitorByName(shortName: string): Competitor | undefined {
  return allCompetitors.find(
    (c) => c.shortName.toLowerCase() === shortName.toLowerCase()
  )
}

// -----------------------------------------------------------------------------
// Chart color palette (ordered for consistent rendering)
// -----------------------------------------------------------------------------
export const competitorColors: string[] = allCompetitors.map((c) => c.color)
