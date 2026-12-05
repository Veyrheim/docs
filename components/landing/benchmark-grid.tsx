import type { BenchmarkMetric } from '@/lib/landing-data';

export interface BenchmarkGridProps {
  metrics: readonly BenchmarkMetric[];
}

export function BenchmarkGrid({ metrics }: BenchmarkGridProps) {
  return (
    <div className="grid grid-cols-1 border-t border-fd-border md:grid-cols-3 md:divide-x md:divide-fd-border">
      {metrics.map((metric) => {
        const maxUs = Math.max(metric.veyrheimUs, metric.rawUs, 0.01);
        const veyrheimPct = Math.max(8, Math.round((metric.veyrheimUs / maxUs) * 100));
        const rawPct = Math.max(8, Math.round((metric.rawUs / maxUs) * 100));

        return (
          <div
            key={metric.route}
            className="flex flex-col justify-between gap-6 border-b border-fd-border py-7 md:border-b-0 md:px-6 first:md:pl-0 last:md:pr-0"
          >
            <div>
              <p className="font-mono text-xs text-fd-muted-foreground">{metric.route}</p>
              <p className="mt-2 font-mono text-3xl font-semibold tracking-[-0.03em] text-fd-foreground tabular-nums">
                {metric.delta}
              </p>
              <h3 className="mt-1.5 text-sm font-semibold text-fd-foreground">
                {metric.workload}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-fd-muted-foreground">
                {metric.summary}
              </p>
            </div>

            <div className="space-y-3 pt-2 font-mono text-xs tabular-nums">
              <div className="space-y-1">
                <div className="flex items-center justify-between text-fd-foreground">
                  <span>Veyrheim</span>
                  <span className="font-medium">{metric.veyrheimUs.toFixed(2)} µs</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-[2px] bg-fd-muted">
                  <div
                    className="h-full bg-[var(--vh-bronze-500)] dark:bg-[var(--vh-bronze-400)]"
                    style={{ width: `${veyrheimPct}%` }}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between text-fd-muted-foreground">
                  <span>Raw HTTP router</span>
                  <span>{metric.rawUs.toFixed(2)} µs</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-[2px] bg-fd-muted">
                  <div
                    className="h-full bg-[#A89B89] dark:bg-[#5A4F42]"
                    style={{ width: `${rawPct}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
