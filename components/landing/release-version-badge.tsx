import { latestRelease } from '@/lib/shared';

export function ReleaseVersionBadge() {
  return (
    <a
      href={latestRelease.releaseUrl}
      target="_blank"
      rel="noreferrer"
      aria-label={`Latest release ${latestRelease.tag} on GitHub`}
      title={`Release ${latestRelease.tag} on GitHub`}
      className="inline-flex h-7 items-center gap-1.5 whitespace-nowrap rounded-[4px] border border-fd-border bg-fd-card px-2.5 font-mono text-xs font-medium tabular-nums text-fd-foreground transition-colors hover:border-[var(--vh-bronze-500)] hover:bg-[var(--vh-accent-surface)] hover:text-fd-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fd-ring motion-reduce:transition-none"
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--vh-accent)]" />
      <span>{latestRelease.tag}</span>
    </a>
  );
}
