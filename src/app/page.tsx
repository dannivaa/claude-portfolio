import Navbar from '@/components/Navbar';
import { PageTransition } from '@/components/PageTransition';
import Footer from '@/components/Footer';
import { WorkCard } from '@/components/home/WorkCard';
import { CompanyLink } from '@/components/CompanyLink';
import type { Company } from '@/lib/companies';
import { PROJECTS } from '@/lib/projects';

/** field: what the company does, so a recruiter knows the domain without looking it up. */
type Job = { company: Company; field: string; role: string; platform: string; period: string };

/** Years only, no months. Keep roles and years in step with the About page, the CV and LinkedIn. */
const EXPERIENCE: Job[] = [
  { company: 'Homecrowd', field: 'Sports-fan rewards', role: 'Product Designer', platform: 'iOS', period: '2026' },
  { company: 'Lyxonn', field: 'Crypto & fintech', role: 'Product Designer & UX/UI Designer', platform: 'Mobile & desktop', period: '2024 – 2026' },
  { company: 'GudFood Home', field: 'Food delivery', role: 'UX/UI Designer', platform: 'iOS', period: '2024' },
  { company: 'Skvot', field: 'Edtech', role: 'UX/UI Designer', platform: 'iOS', period: '2024' },
];

/* Two stacks that fill left, right, left, right. Short and tall cards alternate down each one,
   so the rows are staggered. Frame heights are Rachel's, for a 570px card. */
const WORK_COLUMNS = [0, 1].map((c) =>
  PROJECTS.map((project, i) => ({ project, i })).filter(({ i }) => i % 2 === c),
);
const FRAMES = ['570 / 321', '570 / 449', '570 / 394', '570 / 321'];

export default function Home() {
  return (
    <>
      <Navbar />

      <PageTransition>
        <main>
          {/* HERO */}
          {/* Headline left, intro right on its baseline: the two-column grid the work below follows */}
          <section className="hero">
            <div className="wrap wrap--page hero-grid">
              <h1 className="hero-title">
                <span className="hero-line">I&rsquo;m Danylo,</span>
                <span className="hero-line">a product designer</span>
                <span className="hero-line">obsessed with craft.</span>
              </h1>
              <p className="hero-lede">
                <strong>Before I design anything, I want to know why it&rsquo;s needed.</strong> I look at the data, talk
                to users and get clear on what the business is after. AI speeds up the groundwork, so I can test more
                ideas and spend longer on the&nbsp;details.
              </p>
            </div>
          </section>

          {/* WORK */}
          <section id="projects" className="section work-section" aria-label="Selected work">
            <div className="wrap wrap--page">
              <div className="work-grid">
                {WORK_COLUMNS.map((column, c) => (
                  <div key={c} className="work-col">
                    {column.map(({ project, i }) => (
                      <WorkCard key={project.slug} project={project} order={i} frame={FRAMES[i % FRAMES.length]} />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* EXPERIENCE: one ruled line per role, the way the work grid captions read */}
          <section id="experience" className="section" aria-labelledby="experience-title">
            <div className="wrap wrap--page">
              <h2 id="experience-title" className="section-title">
                Experience
              </h2>
              <ol className="xp-list">
                {EXPERIENCE.map((job) => (
                  <li key={job.company} className="xp-row">
                    <p className="xp-when">{job.period}</p>
                    <h3 className="xp-org">
                      <CompanyLink name={job.company} /> <span>· {job.field}</span>
                    </h3>
                    <p className="xp-role">
                      {job.role} <span>· {job.platform}</span>
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        </main>

        <Footer />
      </PageTransition>
    </>
  );
}
