import type { Metadata } from 'next';
import '@/styles/case-study.css';
import '@/styles/case-story.css';
import Navbar from '@/components/Navbar';
import { PageTransition } from '@/components/PageTransition';
import Footer from '@/components/Footer';
import { CsFacts, CsHeader, CsHeroMedia, CsLayout, CsScreens, CsSection, CsText, CsVisuals, type Screen } from '@/components/case-study/CaseStudy';
import { CsSketches } from '@/components/case-study/CsStory';
import {
  SkvotCompetitors,
  SkvotHomeStructure,
  SkvotLimits,
  SkvotMetrics,
  SkvotMoodboard,
  SkvotTabs,
} from '@/components/case-study/research/SkvotResearch';
import { getProject } from '@/lib/projects';

const project = getProject('skvot');

export const metadata: Metadata = {
  title: `${project.name}: ${project.title}`,
  description: project.summary,
};

const screen = (n: number, alt: string): Screen => ({ src: `/images/Skvot/0${n}.png`, alt, width: 1179, height: 2556 });

export default function SkvotCaseStudy() {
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
                { label: 'Timeline', value: 'March to April 2024' },
                { label: 'Scope', value: 'UX Research · Competitor Analysis · Wireframing · UI Design · Prototyping' },
              ]}
            />

            <CsSection label="Problem" title="Students needed three places to follow one course.">
              <CsText>
                <p>Skvot is the largest pop-culture education platform in Ukraine, with courses in design, film, music and other creative fields. It only had a website. Students watched lectures there, wrote to their lecturers on Telegram, and went to a separate personal cabinet for feedback.</p>
              </CsText>
              <CsVisuals>
                <CsSketches
                  tag="One course, three places"
                  items={[
                    { kind: 'video', label: 'Lectures on the website' },
                    { kind: 'chat', label: 'Questions on Telegram' },
                    { kind: 'feedback', label: 'Feedback in the cabinet' },
                  ]}
                />
              </CsVisuals>
            </CsSection>

            <CsSection label="Competitor research" title="The main competitor is weak at video lectures.">
              <CsText>
                <p>I compared the UX of five learning platforms to see what each one did well. Prjctr is the main rival. Its course pages and library are good, but its video lectures get in the way.</p>
              </CsText>
              <CsVisuals>
                <SkvotCompetitors />
              </CsVisuals>
            </CsSection>

            <CsSection label="Key insight" title="Most students can’t hand in homework from a phone.">
              <CsText>
                <p>I expected homework submission to be one of the main features, but the research showed that hardly anyone would use it, so I left it out. Most lecturers did want to grade work and write feedback from their phone, and that stayed in.</p>
              </CsText>
              <CsVisuals>
                <SkvotLimits />
              </CsVisuals>
            </CsSection>

            <CsSection label="App structure" title="I put the whole course into four tabs.">
              <CsText>
                <p>The app opens on this week&rsquo;s schedule. Lectures, grades and messages are all in the same app now.</p>
              </CsText>
              <CsVisuals>
                <SkvotTabs />
                <SkvotHomeStructure />
              </CsVisuals>
            </CsSection>

            <CsSection label="Visual direction" title="I wanted the app to feel like part of pop culture.">
              <CsText>
                <p>Skvot&rsquo;s brand comes from pop culture, so I collected posters, zines and streetwear for the moodboard and skipped other learning apps.</p>
              </CsText>
              <CsVisuals>
                <SkvotMoodboard />
                <CsScreens
                  project={project}
                  screens={[
                    screen(6, 'My Courses with progress on current courses'),
                    screen(5, 'An article in the Culture tab'),
                    screen(4, 'Course page for UX/UI for game development with dates and programme'),
                  ]}
                />
              </CsVisuals>
            </CsSection>

            <CsSection label="Success metrics" title="The app is a concept, so I chose what to measure.">
              <CsText>
                <p>I designed it in four weeks and handed it off. These are the numbers I&rsquo;d check first after a launch.</p>
              </CsText>
              <CsVisuals>
                <SkvotMetrics />
              </CsVisuals>
            </CsSection>
          </CsLayout>
        </main>

        <Footer />
      </PageTransition>
    </>
  );
}
