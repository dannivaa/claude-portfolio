import type { CSSProperties } from 'react';
import Link from 'next/link';
import { ProjectScene } from '@/components/home/scenes';
import type { Project } from '@/lib/projects';

/** order: the card's place in the list, for the single column on phones. frame: the media's aspect ratio. */
export function WorkCard({ project, order, frame }: { project: Project; order: number; frame: string }) {
  return (
    <Link href={`/${project.slug}`} className="work-card" style={{ order, '--frame': frame } as CSSProperties}>
      <div data-cursor="case-study">
        <ProjectScene project={project} />
      </div>
      <div className="work-body">
        <h3 className="work-title">{project.name}</h3>
        <p className="work-meta">
          <span aria-hidden="true">/</span> {project.status} {project.year}
        </p>
      </div>
    </Link>
  );
}
