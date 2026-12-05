'use client';

import { useEffect, useState } from 'react';
import type { LandingSectionId, NavSection } from '@/lib/landing-data';

export interface SectionRailProps {
  sections: readonly NavSection[];
}

export function SectionRail({ sections }: SectionRailProps) {
  const [activeId, setActiveId] = useState<LandingSectionId>(sections[0]?.id ?? 'framework');

  useEffect(() => {
    const elements = sections
      .map((section) => document.getElementById(section.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id as LandingSectionId);
        }
      },
      {
        rootMargin: '-18% 0px -65% 0px',
        threshold: 0,
      },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [sections]);

  return (
    <aside
      aria-label="On this page"
      className="hidden xl:block xl:border-r xl:border-fd-border"
    >
      <nav className="sticky top-24 py-10 pr-5 pl-6">
        <ul className="space-y-1 border-l border-fd-border">
          {sections.map((section) => {
            const isActive = section.id === activeId;
            return (
              <li key={section.id} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute top-1.5 bottom-1.5 -left-[2px] w-[3px] transition-opacity motion-reduce:transition-none ${
                    isActive
                      ? 'bg-[var(--vh-bronze-500)] opacity-100 dark:bg-[var(--vh-bronze-400)]'
                      : 'opacity-0'
                  }`}
                />
                <a
                  href={`#${section.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => setActiveId(section.id)}
                  className={`block py-1.5 pl-4 text-[13px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fd-ring motion-reduce:transition-none ${
                    isActive
                      ? 'font-semibold text-fd-primary'
                      : 'text-fd-muted-foreground hover:text-fd-foreground'
                  }`}
                >
                  {section.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
