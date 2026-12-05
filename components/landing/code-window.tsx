import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { highlight } from 'fumadocs-core/highlight';
import { FileCode2 } from 'lucide-react';
import type { CodeLanguage } from '@/lib/landing-data';
import { veyrheimNordicTheme } from '@/lib/shiki-theme';

export interface CodeWindowProps {
  filename: string;
  lang: CodeLanguage;
  code: string;
  badge?: string;
  className?: string;
}

export async function renderHighlightedCode(
  code: string,
  lang: CodeLanguage,
): Promise<ReactNode> {
  return highlight(code.trimEnd(), {
    lang,
    theme: veyrheimNordicTheme,
    components: {
      pre: ({ className, style, ...props }: ComponentPropsWithoutRef<'pre'>) => (
        <pre
          {...props}
          style={{ ...style, backgroundColor: 'transparent' }}
          className={`vh-code-lines m-0 overflow-x-auto bg-transparent px-4 py-4 font-mono text-[12.5px] leading-[1.68] text-[#ECE4D8] ${className ?? ''}`}
        />
      ),
    },
  });
}

export async function CodeWindow({
  filename,
  lang,
  code,
  badge,
  className = '',
}: CodeWindowProps) {
  const rendered = await renderHighlightedCode(code, lang);

  return (
    <div
      className={`overflow-hidden rounded-[4px] border border-[#332A20] border-t-[3px] border-t-[#C8923E] bg-[#181410] text-[#ECE4D8] ${className}`}
    >
      <div className="flex items-center justify-between gap-3 border-b border-[#332A20] bg-[#120F0C] px-4 py-2.5 text-xs font-mono">
        <span className="flex min-w-0 items-center gap-2 text-[#F5EFE6]">
          <FileCode2 className="h-3.5 w-3.5 shrink-0 text-[#DFA852]" aria-hidden="true" />
          <span className="truncate">{filename}</span>
        </span>
        {badge ? (
          <span className="shrink-0 text-[11px] text-[#B8AA96]">{badge}</span>
        ) : null}
      </div>
      <div className="overflow-x-auto">{rendered}</div>
    </div>
  );
}
