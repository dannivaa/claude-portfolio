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
                { label: 'Timeline', value: 'March to May 2026' },
                { label: 'Scope', value: 'Product Audit · Competitor Research · Brand Identity · Paywall Design' },
              ]}
            />

            {/* The headlines tell the story on their own, and each section shows what it says */}
            <CsSection label="Problem" title="AI companion apps are hard to tell apart.">
              <CsText>
                <p>Safey is for people between 15 and 35 who feel lonely: introverts, people who find it hard to meet anyone new, or anyone who wants to talk without being judged. I compared six apps in this space. Their features barely differed, and they looked much the same.</p>
              </CsText>
              <CsVisuals>
                <SafeyUsualApp />
              </CsVisuals>
            </CsSection>

            <CsSection label="Competitor research" title="CHAI makes the most money per download.">
              <CsText>
                <p>Grok has the highest revenue, but it also has 5 million downloads. CHAI made $2M from 300,000, so I studied how it sells its subscription.</p>
              </CsText>
              <CsVisuals>
                <SafeyRevenueChart />
              </CsVisuals>
            </CsSection>

            <CsSection label="Key insight" title="CHAI offers a free trial before asking for a full year.">
              <CsText>
                <p>Its paywall comes up right after sign-up, with three free days on the yearly plan. Replika, the app closest to Safey, only sells a yearly plan and has no trial. You have to commit to a year before you can try any of the paid features.</p>
              </CsText>
              <CsVisuals>
                <SafeyPaywallMatrix />
              </CsVisuals>
            </CsSection>

            <CsSection label="Paywall design" title="I gave Safey a three-day trial on the yearly plan.">
              <CsText>
                <p>There is one subscription, AI+, because calls, photos and a custom personality don&rsquo;t make much sense sold separately. I based the rest of the screen on what I&rsquo;d seen in the other apps.</p>
              </CsText>
              <CsVisuals>
                <SafeyPaywall />
              </CsVisuals>
            </CsSection>

            <CsSection label="Brand identity" title="I wanted Safey to feel warm and personal.">
              <CsText>
                <p>The illustrations are hand-drawn, starting with the hug on the first screen. The companions have their own styles too, from realistic to cartoon and anime.</p>
              </CsText>
              <CsVisuals>
                <SafeyIdentity />
              </CsVisuals>
            </CsSection>

            <CsSection label="Success metrics" title="Safey hasn’t launched, so I set a target.">
              <CsText>
                <p>The median freemium app turns <strong>2.1%</strong> of downloads into paying users within 35 days, according to RevenueCat&rsquo;s <a href="https://www.revenuecat.com/state-of-subscription-apps" target="_blank" rel="noreferrer">State of Subscription Apps 2026</a>. That&rsquo;s the number I&rsquo;d want Safey to beat, and I think the trial and the comparison table would help.</p>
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
