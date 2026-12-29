'use client';

import Link from 'next/link';
import { useState, type MouseEvent } from 'react';
import { usePathname } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { SideDot } from '@/components/SideDot';
import { PROJECTS } from '@/lib/projects';

// The homepage is the work page, and a case study is part of it
const WORK_PATHS = new Set(['/', ...PROJECTS.map((p) => `/${p.slug}`)]);

export default function Navbar() {
  const pathname = usePathname();
  const project = PROJECTS.find((p) => pathname === `/${p.slug}`);

  // The last case study visited, so its name is still there while the way back blurs out
  const [crumb, setCrumb] = useState(project ?? PROJECTS[0]);
  if (project && project !== crumb) setCrumb(project);

  // Already home: jump to the top instead of a no-op navigation
  const toTopIfHome = (e: MouseEvent) => {
    if (pathname === '/') {
      e.preventDefault();
      window.scrollTo(0, 0);
      history.replaceState(null, '', '/');
    }
  };

  return (
    <>
      {/* Beside the header, not in it: the header's view-transition-name cuts anything inside it off
          from the page behind, and a blur in there has nothing to blur */}
      <div className="nav-veil" aria-hidden="true" />
      <header className="nav" data-case={project ? '' : undefined} style={{ viewTransitionName: 'site-header' }}>
        <div className="wrap wrap--wide">
          {/* The name and the way back share one spot and blur into each other, so both stay mounted */}
          <div className="nav-swap" data-off={project ? '' : undefined}>
            <Link href="/" className="nav-brand" onClick={toTopIfHome}>
              <span className="nav-name">
                Danylo Ivanov
                <span className="nav-role">Product Designer &amp; Builder</span>
              </span>
            </Link>
          </div>
          <div className="nav-swap" data-off={project ? undefined : ''}>
            <div className="nav-crumb">
              <Link href="/">
                <ArrowLeft size={15} strokeWidth={2} aria-hidden />
                Work
              </Link>
              <span aria-hidden="true">/</span>
              <span key={crumb.slug} className="nav-crumb-here">
                {crumb.name}
              </span>
            </div>
          </div>

          <nav className="nav-links" aria-label="Sections">
            <SideDot index={WORK_PATHS.has(pathname) ? 0 : ['/about', '/contact'].indexOf(pathname) + 1 || -1} />
            <Link href="/" aria-current={WORK_PATHS.has(pathname) ? 'page' : undefined} onClick={toTopIfHome}>
              Work
            </Link>
            <Link href="/about" aria-current={pathname === '/about' ? 'page' : undefined}>
              About
            </Link>
            <Link href="/contact" aria-current={pathname === '/contact' ? 'page' : undefined}>
              Contact
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}
