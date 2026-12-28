import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { PageTransition } from '@/components/PageTransition';
import Footer from '@/components/Footer';
import { CompanyLink } from '@/components/CompanyLink';
import type { Company } from '@/lib/companies';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Danylo Ivanov, product designer in Kyiv: how he works, where he has worked, and the drums, songs, books and manga outside of design.',
};

/** field: what the company does, so a recruiter knows the domain without looking it up. */
type Job = { role: string; company: Company; field: string; platform: string; period: string; summary?: string };

/** Years only, no months. Keep roles and years in step with the home page, the CV and LinkedIn. */
const EXPERIENCE: Job[] = [
  {
    role: 'Product Designer',
    company: 'Homecrowd',
    field: 'Sports-fan rewards',
    platform: 'iOS',
    period: '2026',
    summary:
      'An iOS app that rewards college sports fans and supports their schools. Reworked flows that felt overwhelming and hard to navigate, which reduced friction for users. Built up the design system and improved handoff, which cut back-and-forth with developers. Lead the design work with an external design studio.',
  },
  {
    role: 'Product Designer & UX/UI Designer',
    company: 'Lyxonn',
    field: 'Crypto & fintech',
    platform: 'Mobile & desktop',
    period: '2024 – 2026',
    summary:
      'Designed payments and KYC flows and responsive interfaces for mobile and web. Drove conversion work through user research, competitive analysis and usability testing. Built and maintained the design system in Figma and handed off to developers.',
  },
  {
    role: 'UX/UI Designer',
    company: 'GudFood Home',
    field: 'Food delivery',
    platform: 'iOS',
    period: '2024',
    summary:
      'Interviewed stakeholders and customers to find out why people didn’t order twice. Designed a feedback system and redesigned the core screens of a frozen-food delivery app shipping to 26 cities.',
  },
  {
    role: 'UX/UI Designer',
    company: 'Skvot',
    field: 'Edtech',
    platform: 'iOS',
    period: '2024',
    summary:
      'Took the first mobile app for Ukraine’s largest pop-culture school from competitor research to UI. Cut homework submission after research showed students and lecturers wouldn’t use it on a phone.',
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <PageTransition>
        {/* The home page grid throughout: photo and bio side by side, then each section with its
            heading in the left half and its content from the halfway line, like a CV */}
        <main className="about">
          <div className="wrap wrap--wide">
            <h1 className="visually-hidden">About Danylo Ivanov</h1>

            <section className="about-intro" aria-label="Bio">
              <figure className="about-photo">
                <Image
                  src="/images/about me.png"
                  alt="Danylo holding a pizza at a restaurant in Kyiv"
                  fill
                  sizes="(max-width: 768px) calc(100vw - 32px), 50vw"
                  preload
                />
              </figure>

              <div className="about-bio">
                <p>
                  My name is Danylo Ivanov, and I&rsquo;m a product designer in Kyiv, obsessed with craft. I start with
                  data, what&rsquo;s actually happening, before I move. Then I talk to users, learn what they need and
                  build something that matters.
                </p>
                <p>
                  AI speeds up my groundwork, from research synthesis to prototypes and specs, so I can test more ideas
                  and spend longer on the details that ship. I design products the same way: AI where it earns its
                  place, and a lot of iterations until a flow feels obvious. You can see how that plays out in my <Link href="/">work</Link>.
                </p>
                <p>
                  Outside of design I play drums and write my own songs. I build my own apps, read constantly, books
                  and manga, cook and watch anime. It&rsquo;s how I stay sane.
                </p>
              </div>
            </section>

            <section className="about-row" aria-labelledby="about-experience">
              <h2 id="about-experience" className="about-heading">
                Experience
              </h2>
              <ol className="about-list">
                {EXPERIENCE.map((job) => (
                  <li key={job.company}>
                    <p className="about-item-title">
                      {job.role} at <CompanyLink name={job.company} />
                    </p>
                    {job.summary && <p className="about-item-summary">{job.summary}</p>}
                    <p className="about-item-meta">
                      {job.field} <span aria-hidden="true">·</span> {job.platform} <span aria-hidden="true">·</span>{' '}
                      <span className="about-item-period">{job.period}</span>
                    </p>
                  </li>
                ))}
              </ol>
            </section>

            <section className="about-row" aria-labelledby="about-music">
              <h2 id="about-music" className="about-heading">
                Music
              </h2>
              <div className="about-row-body">
                <p className="about-lede">Music keeps me going. This is the playlist I build things to.</p>
                <iframe
                  className="about-playlist"
                  title="Danylo’s go-to playlist for building things on Spotify"
                  src="https://open.spotify.com/embed/playlist/2l4YUpAEfKwN8IJsKLgYOY?utm_source=generator"
                  width="100%"
                  height="480"
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                />
                <p className="about-colophon">
                  Built with love.
                  <br />
                  Last updated October 2026
                </p>
              </div>
            </section>
          </div>
        </main>

        <Footer />
      </PageTransition>
    </>
  );
}
