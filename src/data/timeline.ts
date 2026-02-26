export interface TimelinePhase {
  phase: number
  title: string
  days: string
  color: string
  icon: string
  goals: string[]
  kpis: string[]
}

export const timelinePhases: TimelinePhase[] = [
  {
    phase: 1,
    title: 'Listen, Map, Prioritize',
    days: 'Days 1\u201330',
    color: 'ninja-blue',
    icon: 'Search',
    goals: [
      'Complete enterprise and government partner landscape audit across all 5 SEA markets',
      'Ride-alongs with existing SI and VAR partners to understand enterprise workflows',
      'Map government procurement channels and compliance requirements per country',
      'Finalize VAD shortlist (M.Tech / Netpoleon / Westcon) for enterprise distribution',
      'Build country-level competitive intelligence focusing on ManageEngine displacement',
    ],
    kpis: [
      'Enterprise partner audit complete',
      '10+ SI/VAR meetings conducted',
      'VAD shortlist finalized',
    ],
  },
  {
    phase: 2,
    title: 'Recruit, Enable, Activate',
    days: 'Days 31\u201360',
    color: 'ninja-cyan',
    icon: 'Rocket',
    goals: [
      'Sign first regional VAD agreement with enterprise distribution capabilities',
      'Launch SI/VAR enablement program with enterprise sales playbooks',
      'Activate 5 new enterprise pipeline opportunities through SI partners',
      'Establish Crayon billing integration for streamlined enterprise transactions',
      'Execute first ManageEngine displacement POC with an enterprise account',
    ],
    kpis: [
      '1+ VAD signed',
      '5+ enterprise pipeline opportunities',
      'SI enablement program live',
    ],
  },
  {
    phase: 3,
    title: 'Scale, Measure, Iterate',
    days: 'Days 61\u201390',
    color: 'ninja-green',
    icon: 'TrendingUp',
    goals: [
      'Active enterprise pipeline across 3+ countries demonstrating regional traction',
      'First SI-sourced enterprise deal closed proving the channel model works',
      'Quarterly business review with each signed VAD and key SI partners',
      'Identify MSP opportunities that emerge naturally from the channel',
      'Present enterprise channel performance and recommendations to leadership',
    ],
    kpis: [
      'Enterprise pipeline in 3+ markets',
      'First enterprise deal closed',
      'QBR cadence established',
    ],
  },
]

export const phaseColors: Record<string, string> = {
  'ninja-blue': '#007da5',
  'ninja-cyan': '#55ebff',
  'ninja-green': '#04FF88',
}

export function getPhase(phaseNumber: number): TimelinePhase | undefined {
  return timelinePhases.find((p) => p.phase === phaseNumber)
}

export function getAllGoals(): { phase: number; goal: string }[] {
  return timelinePhases.flatMap((p) =>
    p.goals.map((goal) => ({ phase: p.phase, goal }))
  )
}

export function getAllKPIs(): { phase: number; kpi: string }[] {
  return timelinePhases.flatMap((p) =>
    p.kpis.map((kpi) => ({ phase: p.phase, kpi }))
  )
}

export interface Milestone {
  day: number
  label: string
  phase: number
}

export const milestones: Milestone[] = [
  { day: 7, label: 'Enterprise partner audit kickoff', phase: 1 },
  { day: 14, label: 'First SI ride-along complete', phase: 1 },
  { day: 21, label: 'VAD shortlist drafted', phase: 1 },
  { day: 30, label: 'Phase 1 review', phase: 1 },
  { day: 37, label: 'VAD negotiations begin', phase: 2 },
  { day: 45, label: 'SI enablement program launch', phase: 2 },
  { day: 52, label: 'First enterprise pipeline opportunities', phase: 2 },
  { day: 60, label: 'Phase 2 review', phase: 2 },
  { day: 70, label: 'Multi-country enterprise pipeline active', phase: 3 },
  { day: 80, label: 'First QBR conducted', phase: 3 },
  { day: 85, label: 'MSP opportunity assessment', phase: 3 },
  { day: 90, label: 'Leadership presentation', phase: 3 },
]
