import type { Metadata } from 'next';
import '@/styles/case-study.css';
import '@/styles/case-story.css';
import Navbar from '@/components/Navbar';
import { PageTransition } from '@/components/PageTransition';
import Footer from '@/components/Footer';
import { CsFacts, CsHeader, CsHeroMedia, CsLayout, CsScreens, CsSection, CsText, CsVisuals, type Screen } from '@/components/case-study/CaseStudy';
import { CsJourney } from '@/components/case-study/CsStory';
import { GudFoodAffinity, GudFoodBarriers, GudFoodFeedback, GudFoodLostFeedback } from '@/components/case-study/research/GudFoodResearch';
import { getProject } from '@/lib/projects';

const project = getProject('gudfood');

export const metadata: Metadata = {
  title: `${project.name}: ${project.title}`,
  description: project.summary,
};

const screen = (n: number, alt: string): Screen => ({ src: `/images/GudFood/0${n}.png`, alt, width: 1179, height: 2556 });

export default function GudFoodCaseStudy() {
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
                { label: 'Role', value: 'UX/UI Designer' },
                { label: 'Timeline', value: 'September to November 2024' },
                { label: 'Scope', value: 'Stakeholder Interviews · UX Research · Hypothesis Generation · UI Redesign · Prototyping' },
              ]}
            />

            <CsSection label="Problem" title="Customers ordered once or twice and didn’t come back.">
              <CsText>
                <p>GudFood Home delivers frozen food to 26 Ukrainian cities, both its own dishes and dishes from restaurants. The team could see people leaving but didn&rsquo;t know why. The app had no ratings or reviews, and no way to report a problem with an order.</p>
              </CsText>
              <CsVisuals>
                <GudFoodLostFeedback />
              </CsVisuals>
            </CsSection>

            <CsSection label="User research" title="I interviewed two people who had never ordered.">
              <CsText>
                <p>I talked to four people in total. The other two were an existing customer and someone who knew the brand but had doubts about it. Regular customers get used to the annoying parts of an app, so I wanted to hear from people who had decided against it.</p>
              </CsText>
              <CsVisuals>
                <GudFoodAffinity />
              </CsVisuals>
            </CsSection>

            <CsSection label="Key insight" title="Design could fix two of the four barriers.">
              <CsText>
                <p>The interviews gave me four reasons people didn&rsquo;t order or didn&rsquo;t return. Delivery prices and stock aren&rsquo;t something I can change on a screen, so I wrote those two up and passed them to the business.</p>
              </CsText>
              <CsVisuals>
                <GudFoodBarriers />
              </CsVisuals>
            </CsSection>

            <CsSection label="Feedback system" title="I made rating an order take under ten seconds.">
              <CsText>
                <p>A long form would get ignored. The ratings also had to be useful to the next customer, so they show up on the dish and on the restaurant.</p>
              </CsText>
              <CsVisuals>
                <GudFoodFeedback />
              </CsVisuals>
            </CsSection>

            <CsSection label="App redesign" title="I redesigned the main screens too.">
              <CsText>
                <p>People compare GudFood with Glovo and Bolt Food, and they won&rsquo;t trust its ratings if the rest of the app feels worse. I worked on checkout, order tracking and past orders, where you can now order the same thing again in one tap.</p>
              </CsText>
              <CsVisuals>
                <CsScreens
                  project={project}
                  screens={[
                    screen(5, 'Checkout with address, courier or postal delivery, and Apple Pay'),
                    screen(6, 'Active order tracking from accepted to delivered with an estimated arrival'),
                    screen(2, 'Past orders, each with Rate order and Order again actions'),
                  ]}
                />
              </CsVisuals>
            </CsSection>

            <CsSection label="Success metrics" title="I expected repeat orders to grow by 10 to 15%.">
              <CsText>
                <p>That was my estimate for the first 90 days after launch. I presented the concept to the product team and they said it fit their roadmap, but it hasn&rsquo;t shipped, so the number is untested.</p>
              </CsText>
              <CsVisuals>
                <CsJourney
                  tag="How a rating should lead to the next order"
                  steps={[
                    { label: 'Gets the order' },
                    { label: 'Rates it' },
                    { label: 'The team sees what to fix' },
                    { label: 'Orders again', metric: 'Repeat order rate' },
                  ]}
                />
              </CsVisuals>
            </CsSection>
          </CsLayout>
        </main>

        <Footer />
      </PageTransition>
    </>
  );
}
