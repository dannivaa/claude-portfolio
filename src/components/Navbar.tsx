'use client';

import Link from 'next/link';
import Image from 'next/image';
import type { MouseEvent } from 'react';
import { usePathname } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { SideDot } from '@/components/SideDot';
import { PROJECTS } from '@/lib/projects';

// The homepage is the work page, and a case study is part of it
const WORK_PATHS = new Set(['/', ...PROJECTS.map((p) => `/${p.slug}`)]);

export default function Navbar() {
  const pathname = usePathname();
  const project = PROJECTS.find((p) => pathname === `/${p.slug}`);

  // Already home: jump to the top instead of a no-op navigation
  const toTopIfHome = (e: MouseEvent) => {
    if (pathname === '/') {
      e.preventDefault();
      window.scrollTo(0, 0);
      history.replaceState(null, '', '/');
    }
  };

  return (
    <header className="nav" data-case={project ? '' : undefined} style={{ viewTransitionName: 'site-header' }}>
      <div className="wrap wrap--wide">
        {project ? (
          // In a case study the name gives way to the way back
          <div className="nav-crumb">
            <Link href="/">
              <ArrowLeft size={15} strokeWidth={2} aria-hidden />
              Work
            </Link>
            <span aria-hidden="true">/</span>
            <span className="nav-crumb-here">{project.name}</span>
          </div>
        ) : (
          <Link href="/" className="nav-brand" onClick={toTopIfHome}>
            <span className="nav-avatar">
              <Image src="/images/pfp3d.png" alt="" width={3920} height={3920} sizes="40px" loading="eager" />
            </span>
            <span className="nav-name">
              Danylo Ivanov
              <span className="nav-role">Product Designer &amp; Builder</span>
            </span>
          </Link>
        )}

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
  );
}
