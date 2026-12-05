'use client';

import { useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';

export interface CliCommandBarProps {
  command: string;
}

export function CliCommandBar({ command }: CliCommandBarProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="mt-6 flex items-center justify-between gap-3 rounded-[4px] border border-[#332A20] bg-[#181410] px-3.5 py-2.5 font-mono text-[13px] text-[#ECE4D8]">
      <div className="flex min-w-0 items-center gap-2.5 overflow-x-auto">
        <Terminal className="h-3.5 w-3.5 shrink-0 text-[#DFA852]" aria-hidden="true" />
        <span className="select-none text-[#857867]">$</span>
        <code className="whitespace-nowrap text-[#F5EFE6]">{command}</code>
        <span
          aria-hidden="true"
          className="vh-cursor inline-block h-3.5 w-[7px] shrink-0 bg-[#DFA852] animate-[vh-blink_1.1s_steps(1)_infinite] motion-reduce:animate-none"
        />
      </div>

      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? 'Copied CLI command' : 'Copy CLI command'}
        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[3px] border border-[#332A20] bg-[#120F0C] text-[#B8AA96] transition-colors hover:border-[#DFA852] hover:text-[#F5EFE6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DFA852] motion-reduce:transition-none"
      >
        {copied ? (
          <Check className="h-3.5 w-3.5 text-[#6AD1A3]" aria-hidden="true" />
        ) : (
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? 'Command copied to clipboard' : ''}
      </span>
    </div>
  );
}
