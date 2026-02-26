import Hero from '@/components/Hero'
import ProblemStatement from '@/components/ProblemStatement'
import RegionOverview from '@/components/RegionOverview'
import ICPStrategySection from '@/components/ICPStrategySection'
import ContactsGap from '@/components/ContactsGap'
import TwentyFourHourSolution from '@/components/TwentyFourHourSolution'
import DistributionStrategy from '@/components/DistributionStrategy'
import Timeline from '@/components/Timeline'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main>
      <Hero />
      <ProblemStatement />
      <RegionOverview />
      <ICPStrategySection />
      <ContactsGap />
      <TwentyFourHourSolution />
      <DistributionStrategy />
      <Timeline />
      <Footer />
    </main>
  )
}
