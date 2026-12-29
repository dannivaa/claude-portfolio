import { Children, isValidElement, type CSSProperties, type ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { getNextProject, type Project } from '@/lib/projects';
import { CsToc, type TocItem } from '@/components/case-study/CsToc';
import { ProjectScene } from '@/components/home/scenes';

export type Screen = { src: string; alt: string; width: number; height: number };
type Fact = { label: string; value: string };

/** The project's palette as CSS variables, for the facts row and the research visuals. */
function brandStyle(project: Project) {
  return {
    '--cs-primary': project.brand.primary,
    '--cs-secondary': project.brand.secondary,
    '--cs-soft': project.brand.soft,
    '--cs-c1': project.stage[0],
    '--cs-c2': project.stage[1],
  } as CSSProperties;
}

function stageStyle(project: Project) {
  return { '--stage-edge': project.stage[0], '--stage-center': project.stage[1] } as CSSProperties;
}

const PHONE_SIZES = '(max-width: 768px) 200px, 280px';

function Phone({ screen, eager }: { screen: Screen; eager?: boolean }) {
  return (
    <figure className="cs-phone">
      <Image
        src={screen.src}
        alt={screen.alt}
        width={screen.width}
        height={screen.height}
        sizes={PHONE_SIZES}
        loading={eager ? 'eager' : undefined}
      />
    </figure>
  );
}

/** The top of the page, first in the contents list: title, animation and facts. */
const OVERVIEW: TocItem = { id: 'overview', label: 'Overview' };

/** The project's name is in the header's breadcrumb and its status in the facts, so only the title shows here. */
export function CsHeader({ project }: { project: Project }) {
  return (
    <section id={OVERVIEW.id} className="cs-head">
      <h1 className="cs-title">{project.title}</h1>
    </section>
  );
}

/**
 * Project facts under the screens: Role, Timeline and Status share one ruled row,
 * Scope runs underneath as tags. Scope arrives as one "A · B · C" string.
 */
export function CsFacts({ project, facts }: { project: Project; facts: Fact[] }) {
  const scope = facts.find((f) => f.label === 'Scope');
  const rest = facts.filter((f) => f !== scope);
  return (
    <section className="cs-facts" aria-label="Project facts">
      <dl className="cs-facts-row">
        {rest.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
        <div>
          <dt>Status</dt>
          <dd className="cs-facts-status">
            <span aria-hidden="true" />
            {project.status} {project.year}
          </dd>
        </div>
      </dl>
      {scope && (
        <div className="cs-facts-scope">
          <p className="cs-facts-label">Scope</p>
          <ul>
            {scope.value.split(' · ').map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

/** The homepage card's motion loop, full width under the title. */
export function CsHeroMedia({ project }: { project: Project }) {
  return (
    <div className="cs-hero-media">
      <ProjectScene project={project} />
    </div>
  );
}

const sectionId = (label: string) => label.toLowerCase().replace(/[^a-z0-9]+/g, '-');

/**
 * One chapter of the story, Rachel's way: a small label, a statement headline, a
 * short paragraph, then whatever shows it.
 */
export function CsSection({ label, title, children }: { label: string; title: string; children?: ReactNode }) {
  const id = sectionId(label);
  return (
    <section id={id} className="cs-section" aria-labelledby={`${id}-title`}>
      <p className="cs-section-label">{label}</p>
      <h2 id={`${id}-title`} className="cs-section-title">
        {title}
      </h2>
      {children}
    </section>
  );
}

export function CsText({ children }: { children: ReactNode }) {
  return <div className="cs-prose">{children}</div>;
}

/** A boxed aside under the hero, for what the reader has to know up front (an NDA, a concept). */
export function CsNote({ children }: { children: ReactNode }) {
  return <p className="cs-note">{children}</p>;
}

/** Research artefacts and screen rows sit in a column under the section text. */
export function CsVisuals({ children }: { children: ReactNode }) {
  return <div className="cs-visuals">{children}</div>;
}

/**
 * An artefact on a panel: a short tag in the corner, the artefact itself, and an optional
 * caption. `context` panels are grey, for what was there before (the category, the old product,
 * raw research); the rest carry the project's tint.
 */
export function CsFigure({ tag, caption, tone, children }: { tag: string; caption?: ReactNode; tone?: 'context'; children: ReactNode }) {
  return (
    <figure className={tone ? `cs-fig cs-fig--${tone}` : 'cs-fig'}>
      <div className="cs-fig-panel">
        <p className="cs-fig-tag">{tag}</p>
        {children}
      </div>
      {caption && <figcaption className="cs-fig-caption">{caption}</figcaption>}
    </figure>
  );
}

/** A row of screens set inside a story section, on the same tinted stage as the hero screens. */
export function CsScreens({ project, screens, caption }: { project: Project; screens: Screen[]; caption?: string }) {
  return (
    <figure className="cs-screens">
      <div className="cs-stage cs-stage--inline" style={stageStyle(project)}>
        <div className="cs-phones">
          {screens.map((screen) => (
            <Phone key={screen.src} screen={screen} />
          ))}
        </div>
      </div>
      {caption && <figcaption className="cs-fig-caption">{caption}</figcaption>}
    </figure>
  );
}

function CsNext({ project }: { project: Project }) {
  const next = getNextProject(project.slug);
  return (
    <section className="cs-next-section" aria-label="Next case study">
      <Link href={`/${next.slug}`} className="cs-next">
        <div className="cs-next-media">
          <Image src={next.thumbnail} alt="" width={2112} height={1308} sizes="(max-width: 768px) calc(100vw - 32px), 320px" />
        </div>
        <div className="cs-next-copy">
          <span className="cs-next-label">Next case study</span>
          <span className="cs-next-title">{next.name}</span>
        </div>
        <ArrowRight className="cs-next-arrow" size={24} strokeWidth={1.75} aria-hidden />
      </Link>
    </section>
  );
}

/** Contents entries, one per CsSection passed to CsLayout. */
function tocFrom(children: ReactNode): TocItem[] {
  return Children.toArray(children).flatMap((child) =>
    isValidElement<{ label?: string }>(child) && child.type === CsSection && child.props.label
      ? [{ id: sectionId(child.props.label), label: child.props.label }]
      : [],
  );
}

/**
 * Case study page frame: a sticky contents list where the other pages have the navigation,
 * everything else (header, screens, story, next project) in the column beside it.
 */
export function CsLayout({ project, children }: { project: Project; children: ReactNode }) {
  return (
    <div className="wrap wrap--wide cs-layout" data-project={project.slug} style={brandStyle(project)}>
      <aside className="cs-side">
        <div className="cs-side-inner">
          <CsToc items={[OVERVIEW, ...tocFrom(children)]} />
        </div>
      </aside>
      <div className="cs-content">
        {children}
        <CsNext project={project} />
      </div>
    </div>
  );
}
