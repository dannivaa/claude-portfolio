import type { Metadata } from 'next';
import '@/styles/case-study.css';
import '@/styles/case-story.css';
import Navbar from '@/components/Navbar';
import { PageTransition } from '@/components/PageTransition';
import Footer from '@/components/Footer';
import { CsFacts, CsFigure, CsHeader, CsHeroMedia, CsLayout, CsNote, CsSection, CsText, CsVisuals } from '@/components/case-study/CaseStudy';
import { CsBars, CsJourney, CsSketches } from '@/components/case-study/CsStory';
import { AdminConfirm, AdminMarketMaker, AdminWallets } from '@/components/case-study/admin/AdminConcept';
import { QuorraOrderView } from '@/components/case-study/research/QuorraResearch';
import { getProject } from '@/lib/projects';

const project = getProject('quorra');

export const metadata: Metadata = {
  title: `${project.name}: ${project.title}`,
  description: project.summary,
};

export default function QuorraCaseStudy() {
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
                { label: 'Timeline', value: '2026' },
                { label: 'Scope', value: 'Flow Optimization · Screen Consolidation · Market Maker Mode · Wallets · Design System' },
              ]}
            />
            <CsNote>
              <strong>Quorra is a stand-in name, and every screen here is a concept recreation.</strong> The company and
              the shipped design stay under NDA, so the screens were built from scratch for the portfolio, with invented
              names, people and values.
            </CsNote>

            <CsSection label="Problem" title="The finance team processed every order from one crowded table.">
              <CsText>
                <p>Quorra is a crypto exchanger with KYC and AML checks, and more than 60 people use its admin panel. The finance team collects the data for each order, checks it and sends the money. I watched them work. Finding the right details in the table took a lot of time, and the metrics showed orders were slow to complete.</p>
              </CsText>
              <CsVisuals>
                <CsSketches
                  tag="The old table"
                  caption="A rough sketch. The real screen is under NDA."
                  items={[{ kind: 'table', label: 'Every order was a row, and nothing in it stood out' }]}
                />
              </CsVisuals>
            </CsSection>

            <CsSection label="Order view" title="I gave each order its own screen.">
              <CsText>
                <p>The team had asked for a better table, so I started with one. It still had no room to look at a single order properly. I dropped it and suggested opening each order in its own view.</p>
              </CsText>
              <CsVisuals>
                <QuorraOrderView />
              </CsVisuals>
            </CsSection>

            <CsSection label="Payout confirmation" title="Sending money is the one step I slowed down.">
              <CsText>
                <p>A payout can&rsquo;t be recalled. Before it goes out, you see the amount and the recipient again and type the last four digits of the card.</p>
              </CsText>
              <CsVisuals>
                <CsFigure tag="Confirm payout">
                  <div className="cs-wide cs-wide--center">
                    <AdminConfirm />
                  </div>
                </CsFigure>
              </CsVisuals>
            </CsSection>

            <CsSection label="Testing" title="The team didn’t like the new flow, so I suggested a test.">
              <CsText>
                <p>They knew the old view well, and this changed the part of the panel they used most. Changing everything at once would have slowed them down and risked mistakes with money, so we released it in stages and tested it with a group of users.</p>
              </CsText>
              <CsVisuals>
                <CsJourney
                  tag="How we introduced the new flow"
                  steps={[
                    { label: 'Understand each sensitive section' },
                    { label: 'Release in stages' },
                    { label: 'Test with a group of users' },
                    { label: 'Decide after a month of metrics' },
                  ]}
                />
              </CsVisuals>
            </CsSection>

            <CsSection label="Results" title="Orders were completed about 35% faster in the first month.">
              <CsText>
                <p>That&rsquo;s the time from taking an order to sending the money, compared with before the launch. The finance team also complained less about the panel. After the launch I made small changes so a few sections were easier to find.</p>
              </CsText>
              <CsVisuals>
                <CsBars
                  tag="Time to complete an order, compared with before the launch"
                  bars={[
                    { name: 'Before', note: 'Crowded table', value: 100, label: '100%' },
                    { name: 'First month', note: 'Order view', value: 65, label: '~65%', lead: true },
                  ]}
                />
              </CsVisuals>
            </CsSection>

            <CsSection label="Other work" title="I also designed two pages for a second exchange.">
              <CsText>
                <p>The company runs another exchange product from the same admin panel. I designed its Market Maker mode, where the team sets the limits for automatic quotes and can stop them, and a Wallets page that shows which wallet is running low.</p>
              </CsText>
              <CsVisuals>
                <CsFigure tag="Market Maker mode">
                  <div className="cs-wide">
                    <AdminMarketMaker />
                  </div>
                </CsFigure>
                <CsFigure tag="Wallets">
                  <div className="cs-wide">
                    <AdminWallets />
                  </div>
                </CsFigure>
              </CsVisuals>
            </CsSection>
          </CsLayout>
        </main>

        <Footer />
      </PageTransition>
    </>
  );
}
