// =============================================================================
// NinjaOne SEA Channel Strategy — Partner Data Layer
// =============================================================================

export interface Partner {
  name: string
  shortName: string // For logo fallback
  description: string
  country: string // Country code: SG, MY, TH, ID, PH, APAC
  logo?: string // Path to /logos/filename
  website?: string
  highlight?: string // Brief highlight stat
}

// -----------------------------------------------------------------------------
// Existing NinjaOne SEA Partners
// -----------------------------------------------------------------------------
export const existingPartners: Partner[] = [
  {
    name: 'IIJ Global Solutions',
    shortName: 'IIJ',
    description: 'Japanese-origin managed services provider with strong enterprise relationships across Southeast Asia.',
    country: 'SG',
    logo: '/logos/iij.png',
    website: 'https://www.iij.ad.jp/en/',
    highlight: 'Japanese enterprise bridge into SEA',
  },
  {
    name: 'VCT NaDS',
    shortName: 'VCT',
    description: 'Filipino IT solutions provider delivering managed services and infrastructure support across the Philippines.',
    country: 'PH',
    logo: '/logos/vct-nads.png',
    website: 'https://www.vctnads.com/',
    highlight: 'Philippine MSP channel anchor',
  },
  {
    name: 'myBATIcloud',
    shortName: 'myBATI',
    description: 'Indonesian cloud services provider focused on cloud migration, managed hosting, and IT infrastructure.',
    country: 'ID',
    logo: '/logos/mybaticloud.png',
    website: 'https://mybaticloud.com/',
    highlight: 'Indonesian cloud-first partner',
  },
  {
    name: 'Crayon',
    shortName: 'Crayon',
    description: 'Cloud-iQ billing platform enabling software licensing and cloud consumption management across APAC.',
    country: 'APAC',
    logo: '/logos/crayon.png',
    website: 'https://www.crayon.com/',
    highlight: '3,500+ APAC partners on Cloud-iQ',
  },
]

// -----------------------------------------------------------------------------
// Regional Value-Added Distributors (Warm-Intro VADs)
// -----------------------------------------------------------------------------
export const regionalVADs: Partner[] = [
  {
    name: 'M.Tech',
    shortName: 'M.Tech',
    description:
      'Cybersecurity-focused value-added distributor headquartered in Singapore with a 2,000+ partner ecosystem. Winner of SolarWinds APJ Distributor of the Year.',
    country: 'SG',
    logo: '/logos/mtech.png',
    website: 'https://www.yourm.tech/',
    highlight: '2,000+ partners, SolarWinds APJ DOTY',
  },
  {
    name: 'Netpoleon',
    shortName: 'Netpoleon',
    description:
      'Value-added distributor present in 8 SEA countries, known for successfully launching CrowdStrike and FireEye into the region.',
    country: 'SG',
    logo: '/logos/netpoleon.png',
    website: 'https://www.netpoleon.com/',
    highlight: 'Present in 8 SEA countries',
  },
  {
    name: 'Westcon-Comstor',
    shortName: 'Westcon',
    description:
      'Global technology distributor with dedicated vendor incubation programs designed to accelerate new vendor adoption across partner networks.',
    country: 'APAC',
    logo: '/logos/westcon.png',
    website: 'https://www.westconcomstor.com/',
    highlight: '12,000+ partners globally',
  },
]

// -----------------------------------------------------------------------------
// Niche / In-Country VADs (by market)
// -----------------------------------------------------------------------------
export const nicheVADs: Partner[] = [
  {
    name: 'Pacific Tech',
    shortName: 'PacTech',
    description:
      'Existing NinjaOne distribution partner in Singapore, also distributes FireMon and other security solutions.',
    country: 'SG',
    logo: '/logos/pacific-tech.png',
    website: 'https://www.pacifictech.com/',
    highlight: 'Existing NinjaOne partner',
  },
  {
    name: 'SIS Distribution',
    shortName: 'SIS',
    description: 'Singapore-based distributor serving the local IT channel with hardware and software solutions.',
    country: 'SG',
    logo: '/logos/sis-distribution.png',
    website: 'https://www.sis.com.sg/',
    highlight: 'Singapore distribution',
  },
  {
    name: 'LinkAxia',
    shortName: 'LinkAxia',
    description:
      'Malaysian value-added distributor with a growing partner base focused on enterprise IT and cybersecurity solutions.',
    country: 'MY',
    logo: '/logos/linkaxia.png',
    website: 'https://www.linkaxia.com/',
    highlight: '330+ partners in Malaysia',
  },
  {
    name: 'Spectrum Edge',
    shortName: 'SpecEdge',
    description: 'Malaysian VAD specializing in IT infrastructure and security distribution across the Malaysian market.',
    country: 'MY',
    logo: '/logos/spectrum-edge.png',
    website: 'https://www.spectrumedge.com/',
    highlight: 'Malaysian VAD',
  },
  {
    name: 'Nextwave',
    shortName: 'Nextwave',
    description: 'Thai value-added distributor providing channel distribution and partner enablement across Thailand.',
    country: 'TH',
    logo: '/logos/nextwave.png',
    website: 'https://www.nextwaveth.com/',
    highlight: 'Thai VAD',
  },
  {
    name: 'PAT / Aswindra',
    shortName: 'PAT',
    description: 'Indonesian distributor serving the local IT channel with infrastructure and software distribution.',
    country: 'ID',
    logo: '/logos/pat-aswindra.png',
    highlight: 'Indonesian distributor',
  },
  {
    name: 'ITSDI',
    shortName: 'ITSDI',
    description:
      'Philippine IT distributor representing 34+ international vendors across enterprise software, security, and infrastructure.',
    country: 'PH',
    logo: '/logos/itsdi.png',
    website: 'https://www.itsdi.com/',
    highlight: '34+ vendors distributed',
  },
  {
    name: 'IPSYSTEMS',
    shortName: 'IPSYS',
    description: 'Philippine IT distributor focused on networking, security, and enterprise infrastructure solutions.',
    country: 'PH',
    logo: '/logos/ipsystems.png',
    website: 'https://www.ipsystems.ph/',
    highlight: 'Philippine IT distributor',
  },
]

// -----------------------------------------------------------------------------
// Enterprise Systems Integrators (by country)
// -----------------------------------------------------------------------------
export const enterpriseSIs: Partner[] = [
  // --- Singapore ---
  {
    name: 'NCS Group',
    shortName: 'NCS',
    description:
      'The #1 IT services company in Singapore with S$2.84B in revenue. Provides end-to-end technology services to government and enterprise clients.',
    country: 'SG',
    logo: '/logos/ncs.png',
    website: 'https://www.ncs.co/',
    highlight: 'S$2.84B revenue, #1 IT services in SG',
  },
  {
    name: 'Kyndryl',
    shortName: 'Kyndryl',
    description:
      'Global IT infrastructure services provider (spun out from IBM) with a strong Singapore presence serving enterprise and government.',
    country: 'SG',
    logo: '/logos/kyndryl.png',
    website: 'https://www.kyndryl.com/',
    highlight: 'Global IT infra, strong SG presence',
  },
  // --- Malaysia ---
  {
    name: 'AKATI Sekurity',
    shortName: 'AKATI',
    description:
      'Malaysian-headquartered cybersecurity firm ranked #12 among global MSSPs. Provides SOC, incident response, and managed security.',
    country: 'MY',
    logo: '/logos/akati.png',
    website: 'https://www.akati.com/',
    highlight: '#12 global MSSP',
  },
  {
    name: 'TM One',
    shortName: 'TM One',
    description:
      'Enterprise arm of Telekom Malaysia, providing cloud, cybersecurity, and digital infrastructure to enterprise and government clients.',
    country: 'MY',
    logo: '/logos/tm-one.png',
    website: 'https://www.tmone.com.my/',
    highlight: 'Telekom Malaysia enterprise arm',
  },
  // --- Thailand ---
  {
    name: 'MFEC',
    shortName: 'MFEC',
    description:
      'The largest listed systems integrator in Thailand, specializing in enterprise digital transformation and cloud migration.',
    country: 'TH',
    logo: '/logos/mfec.png',
    website: 'https://www.mfec.co.th/',
    highlight: 'Largest listed SI in Thailand',
  },
  {
    name: 'CDG Group',
    shortName: 'CDG',
    description:
      'Thai systems integrator providing IT solutions to government and enterprise clients across infrastructure and applications.',
    country: 'TH',
    logo: '/logos/cdg.png',
    website: 'https://www.cdg.co.th/',
    highlight: 'Thai systems integrator',
  },
  // --- Indonesia ---
  {
    name: 'Telkomsigma',
    shortName: 'Telkomsigma',
    description:
      'Telkom Indonesia subsidiary operating GR71-compliant data centers and providing managed IT services to government and enterprise.',
    country: 'ID',
    logo: '/logos/telkomsigma.png',
    website: 'https://www.telkomsigma.co.id/',
    highlight: 'GR71-compliant data centers',
  },
  {
    name: 'Mastersystem Infotama',
    shortName: 'MSI',
    description:
      'Indonesian enterprise IT integrator delivering end-to-end infrastructure, networking, and security solutions.',
    country: 'ID',
    logo: '/logos/mastersystem.png',
    website: 'https://www.mastersystem.co.id/',
    highlight: 'Indonesian enterprise IT',
  },
  // --- Philippines ---
  {
    name: 'ePLDT',
    shortName: 'ePLDT',
    description:
      'Enterprise arm of the PLDT Group, providing data center, cloud, cybersecurity, and managed services across the Philippines.',
    country: 'PH',
    logo: '/logos/epldt.png',
    website: 'https://www.epldt.com/',
    highlight: 'PLDT Group enterprise arm',
  },
  {
    name: 'Trends & Technologies',
    shortName: 'TNT',
    description:
      'Major Filipino IT company with $123M in revenue, delivering enterprise IT infrastructure and managed services.',
    country: 'PH',
    logo: '/logos/tnt.png',
    website: 'https://www.tnti.com/',
    highlight: '$123M revenue',
  },
]

// -----------------------------------------------------------------------------
// Enterprise MSSPs
// -----------------------------------------------------------------------------
export const enterpriseMSSPs: Partner[] = [
  {
    name: 'Ensign InfoSecurity',
    shortName: 'Ensign',
    description:
      'The #1 MSSP in APAC and #7 globally. Pure-play cybersecurity firm offering SOC, threat intelligence, and incident response.',
    country: 'SG',
    logo: '/logos/ensign.png',
    website: 'https://www.ensigninfosecurity.com/',
    highlight: '#1 APAC, #7 global MSSP',
  },
  {
    name: 'Lintasarta',
    shortName: 'Lintasarta',
    description:
      'Indosat subsidiary with 2,400+ enterprise clients, providing managed IT, connectivity, and security services across Indonesia.',
    country: 'ID',
    logo: '/logos/lintasarta.png',
    website: 'https://www.lintasarta.net/',
    highlight: '2,400+ clients, Indosat subsidiary',
  },
  {
    name: 'Globe Business',
    shortName: 'Globe',
    description:
      'Enterprise division of Globe Telecom and the first Secureworks MSSP partner in the Philippines and Asia.',
    country: 'PH',
    logo: '/logos/globe-business.png',
    website: 'https://www.globe.com.ph/business/',
    highlight: 'First Secureworks MSSP partner in PH/Asia',
  },
]

// -----------------------------------------------------------------------------
// Mega Distributors (Reference / Context)
// -----------------------------------------------------------------------------
export const megaDistributors: Partner[] = [
  {
    name: 'Ingram Micro',
    shortName: 'Ingram',
    description:
      'The world\u2019s largest technology distributor, providing global supply chain and channel services across all major markets.',
    country: 'APAC',
    logo: '/logos/ingram-micro.png',
    website: 'https://www.ingrammicro.com/',
    highlight: 'World\u2019s largest tech distributor',
  },
  {
    name: 'VSTECS',
    shortName: 'VSTECS',
    description:
      'Major APAC distributor (formerly ECS) with deep Southeast Asian coverage across enterprise and consumer technology.',
    country: 'APAC',
    logo: '/logos/vstecs.png',
    website: 'https://www.vstecs.com/',
    highlight: 'Major APAC distributor',
  },
  {
    name: 'Synnex Metrodata',
    shortName: 'Synnex',
    description:
      'Indonesia\u2019s leading IT distribution joint venture between TD Synnex and Metrodata, serving the local channel ecosystem.',
    country: 'ID',
    logo: '/logos/synnex-metrodata.png',
    website: 'https://www.synnexmetrodata.com/',
    highlight: 'Indonesia\u2019s leading IT distributor',
  },
]

// -----------------------------------------------------------------------------
// Utility: All partners flattened
// -----------------------------------------------------------------------------
export const allPartners: Partner[] = [
  ...existingPartners,
  ...regionalVADs,
  ...nicheVADs,
  ...enterpriseSIs,
  ...enterpriseMSSPs,
  ...megaDistributors,
]

// -----------------------------------------------------------------------------
// Utility: Country code to display name mapping
// -----------------------------------------------------------------------------
export const countryNames: Record<string, string> = {
  SG: 'Singapore',
  MY: 'Malaysia',
  TH: 'Thailand',
  ID: 'Indonesia',
  PH: 'Philippines',
  APAC: 'Asia-Pacific',
}

// -----------------------------------------------------------------------------
// Utility: Get partners by country
// -----------------------------------------------------------------------------
export function getPartnersByCountry(country: string): Partner[] {
  return allPartners.filter((p) => p.country === country)
}

// -----------------------------------------------------------------------------
// Utility: Get partners by category label
// -----------------------------------------------------------------------------
export type PartnerCategory =
  | 'existing'
  | 'regionalVAD'
  | 'nicheVAD'
  | 'enterpriseSI'
  | 'enterpriseMSSP'
  | 'megaDistributor'

export function getPartnersByCategory(category: PartnerCategory): Partner[] {
  const map: Record<PartnerCategory, Partner[]> = {
    existing: existingPartners,
    regionalVAD: regionalVADs,
    nicheVAD: nicheVADs,
    enterpriseSI: enterpriseSIs,
    enterpriseMSSP: enterpriseMSSPs,
    megaDistributor: megaDistributors,
  }
  return map[category]
}
