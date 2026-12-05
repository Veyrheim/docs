import { FileCode2, Folder, Globe } from 'lucide-react';
import type { ProjectTreeEntry } from '@/lib/landing-data';

export interface ProjectTreeProps {
  entries: readonly ProjectTreeEntry[];
}

const DEPTH_PADDING: Record<ProjectTreeEntry['depth'], string> = {
  0: 'pl-0',
  1: 'pl-4',
  2: 'pl-8',
  3: 'pl-12',
};

export function ProjectTree({ entries }: ProjectTreeProps) {
  return (
    <div className="overflow-hidden rounded-[4px] border border-[#332A20] border-t-[3px] border-t-[#C8923E] bg-[#181410] text-[#ECE4D8]">
      <div className="flex items-center justify-between border-b border-[#332A20] bg-[#120F0C] px-4 py-2.5 font-mono text-xs">
        <span className="text-[#F5EFE6]">acme-api workspace</span>
        <span className="text-[11px] text-[#B8AA96]">41 CLI commands</span>
      </div>

      <ul className="divide-y divide-[#221C16] px-4 py-2 font-mono text-[12.5px]">
        {entries.map((entry) => {
          const Icon =
            entry.kind === 'dir' ? Folder : entry.kind === 'external' ? Globe : FileCode2;

          return (
            <li
              key={`${entry.depth}-${entry.path}`}
              className="flex flex-col gap-0.5 py-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
            >
              <span className={`flex items-center gap-2 ${DEPTH_PADDING[entry.depth]}`}>
                <Icon
                  aria-hidden="true"
                  className={`h-3.5 w-3.5 shrink-0 ${
                    entry.kind === 'dir'
                      ? 'text-[#DFA852]'
                      : entry.kind === 'external'
                        ? 'text-[#ECC27A]'
                        : 'text-[#B8AA96]'
                  }`}
                />
                <span className="text-[#F5EFE6]">{entry.path}</span>
              </span>
              <span className="pl-5 text-[11.5px] text-[#857867] sm:pl-0 sm:text-right">
                {entry.note}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
