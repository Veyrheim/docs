'use client';

import type { ReactNode } from 'react';
import { useState } from 'react';
import { Check, Copy, FileCode2 } from 'lucide-react';
import type { HeroPreviewTab } from '@/lib/landing-data';

export interface RenderedHeroTab {
  readonly id: HeroPreviewTab['id'];
  readonly label: string;
  readonly filename: string;
  readonly badge: string;
  readonly code: string;
  readonly content: ReactNode;
}

export interface HeroContractPreviewProps {
  tabs: readonly RenderedHeroTab[];
}

export function HeroContractPreview({ tabs }: HeroContractPreviewProps) {
  const [activeId, setActiveId] = useState<HeroPreviewTab['id']>(tabs[0]?.id ?? 'contract');
  const [copied, setCopied] = useState(false);

  const activeTab = tabs.find((tab) => tab.id === activeId) ?? tabs[0];
  if (!activeTab) return null;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(activeTab.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="overflow-hidden rounded-[4px] border border-[#332A20] border-t-[3px] border-t-[#C8923E] bg-[#181410] text-[#ECE4D8] shadow-[0_18px_40px_-18px_rgba(11,9,7,0.48)]">
      <div
        role="tablist"
        aria-label="Book resource views"
        className="flex items-center overflow-x-auto border-b border-[#332A20] bg-[#110E0B]"
      >
        {tabs.map((tab) => {
          const selected = tab.id === activeTab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`hero-tab-${tab.id}`}
              aria-selected={selected}
              aria-controls={`hero-panel-${tab.id}`}
              onClick={() => {
                setActiveId(tab.id);
                setCopied(false);
              }}
              className={`relative shrink-0 border-r border-[#332A20] px-4 py-2.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#DFA852] motion-reduce:transition-none ${
                selected
                  ? 'bg-[#181410] text-[#F5EFE6]'
                  : 'text-[#B8AA96] hover:bg-[#14110D] hover:text-[#F5EFE6]'
              }`}
            >
              {tab.label}
              {selected ? (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-[#DFA852]"
                />
              ) : null}
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between gap-3 border-b border-[#332A20] bg-[#120F0C] px-4 py-2 text-xs font-mono">
        <span className="flex min-w-0 items-center gap-2 text-[#F5EFE6]">
          <FileCode2 className="h-3.5 w-3.5 shrink-0 text-[#DFA852]" aria-hidden="true" />
          <span className="truncate">{activeTab.filename}</span>
        </span>
        <div className="flex shrink-0 items-center gap-3">
          <span className="hidden text-[11px] text-[#B8AA96] sm:inline">{activeTab.badge}</span>
          <button
            type="button"
            onClick={handleCopy}
            aria-label={copied ? 'Copied snippet' : `Copy ${activeTab.label}`}
            className="inline-flex h-6 w-6 items-center justify-center rounded-[3px] border border-[#332A20] bg-[#181410] text-[#B8AA96] transition-colors hover:border-[#DFA852] hover:text-[#F5EFE6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DFA852] motion-reduce:transition-none"
          >
            {copied ? (
              <Check className="h-3 w-3 text-[#6AD1A3]" aria-hidden="true" />
            ) : (
              <Copy className="h-3 w-3" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div
        role="tabpanel"
        id={`hero-panel-${activeTab.id}`}
        aria-labelledby={`hero-tab-${activeTab.id}`}
        className="overflow-x-auto"
      >
        {activeTab.content}
      </div>
      <span className="sr-only" aria-live="polite">
        {copied ? `${activeTab.label} copied to clipboard` : ''}
      </span>
    </div>
  );
}
