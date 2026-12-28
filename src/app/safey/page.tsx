import type { Metadata } from 'next';
import '@/styles/case-study.css';
import '@/styles/safey-story.css';
import Navbar from '@/components/Navbar';
import { PageTransition } from '@/components/PageTransition';
import Footer from '@/components/Footer';
import { CsFacts, CsHeader, CsHeroMedia, CsLayout, CsSection, CsText, CsVisuals } from '@/components/case-study/CaseStudy';
import { getProject } from '@/lib/projects';
import { SafeyPaywall } from '@/components/case-study/research/SafeyPaywall';
import {
  SafeyBenchmark,
  SafeyIdentity,
  SafeyMetrics,
  SafeyPaywallMatrix,
  SafeyRevenueChart,
  SafeyUsualApp,
} from '@/components/case-study/research/SafeyResearch';

const project = getProject('safey');

export const metadata: Metadata = {
  title: `${project.name}: ${project.title}`,
  description: project.summary,
};

export default function SafeyCaseStudy() {
  return (
    <>
      <Navbar />

      <PageTransition>
        <main className="cs-main">
          <CsLayout project={project}>
            <CsHeader project={project} />
            <CsHeroMedia project={project} />
            <CsFacts
              project={project}
              facts={[
                { label: 'Role', value: 'Product Designer' },
                { label: 'Timeline', value: 'March — May 2026' },
                { label: 'Scope', value: 'Product Audit · Competitor Research · Brand Identity · Paywall Design' },
              ]}
            />

            {/* The headlines read on from one another, and each one is followed by what shows it */}
            <CsSection label="The category" title="AI companion apps all look alike.">
              <CsText>
                <p>Safey is an AI companion app for people aged 15 to 35 who feel isolated: introverts, people nervous about new connections, anyone who wants to be heard without being judged. The apps already out there share the same features and the same generic look.</p>
              </CsText>
              <CsVisuals>
                <SafeyUsualApp />
              </CsVisuals>
            </CsSection>

            <CsSection label="What earns" title="So I checked which one earns the most from each download.">
              <CsText>
                <p>Grok makes the most money, but it takes 5 million downloads to do it. CHAI makes $2M from 300,000. That made CHAI my main reference.</p>
              </CsText>
              <CsVisuals>
                <SafeyRevenueChart />
              </CsVisuals>
            </CsSection>

            <CsSection label="What works" title="The top earner asks early, but lets people try first.">
              <CsText>
                <p>CHAI shows its paywall right after sign-up, with three free days on the yearly plan. I also used Replika, the closest app to Safey. It sells the year up front with no trial, before you&rsquo;ve seen what you&rsquo;re paying for.</p>
              </CsText>
              <CsVisuals>
                <SafeyPaywallMatrix />
              </CsVisuals>
            </CsSection>

            <CsSection label="The paywall" title="So Safey asks for the year, after three free days.">
              <CsText>
                <p>Calls, photos and a personality you shape yourself only make sense together, so Safey sells one subscription. Each part of the screen answers something from the research.</p>
              </CsText>
              <CsVisuals>
                <SafeyPaywall />
              </CsVisuals>
            </CsSection>

            <CsSection label="The look" title="And it feels warm in a category that looks generic.">
              <CsText>
                <p>Blue and orange, like coming in from the cold, with hand-drawn lines to keep it human.</p>
              </CsText>
              <CsVisuals>
                <SafeyIdentity />
              </CsVisuals>
            </CsSection>

            <CsSection label="The test" title="Safey is a concept, so this is the bar it has to beat.">
              <CsText>
                <p>Freemium apps turn a median <strong>2.1%</strong> of downloads into paying users within 35 days, according to RevenueCat&rsquo;s <a href="https://www.revenuecat.com/state-of-subscription-apps" target="_blank" rel="noreferrer">State of Subscription Apps 2026</a>. My hypothesis is that the trial and the comparison table take Safey past that.</p>
              </CsText>
              <CsVisuals>
                <SafeyBenchmark />
                <SafeyMetrics />
              </CsVisuals>
            </CsSection>
          </CsLayout>
        </main>

        <Footer />
      </PageTransition>
    </>
  );
}
