import { ArrowUpRight } from 'lucide-react';
import { cn } from '../lib/utils';

type Props = {
  label: string;
  before: string;
  after: string;
  delta?: string;
  className?: string;
};

export default function MetricChip({ label, before, after, delta, className }: Props) {
  return (
    <div
      className={cn(
        'inline-flex flex-col rounded-2xl border border-hairline bg-white px-4 py-3',
        className
      )}
    >
      <span className="eyebrow text-[10px]">{label}</span>
      <span className="mt-1 flex items-baseline gap-2 font-mono text-sm text-muted">
        <span className="line-through decoration-hairline">{before}</span>
        <span aria-hidden="true">→</span>
        <span className="text-base font-semibold text-ink">{after}</span>
        {delta && (
          <span className="ml-1 inline-flex items-center gap-0.5 rounded-pill bg-accentSoft px-1.5 py-0.5 text-[11px] font-medium text-accent">
            <ArrowUpRight size={10} />
            {delta}
          </span>
        )}
      </span>
    </div>
  );
}
