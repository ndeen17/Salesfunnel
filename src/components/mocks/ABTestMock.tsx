import { Trophy } from 'lucide-react';
import { cn } from '../../lib/utils';
import FunnelLandingMock, { type LandingVariant } from './FunnelLandingMock';

type Theme = {
  capColor?: string;
  bodyColor?: string;
  labelColor?: string;
  textColor?: string;
};

type Props = {
  winner?: LandingVariant;
  lift?: string;
  metric?: string;
  headlineA?: string;
  headlineB?: string;
  subhead?: string;
  brand?: string;
  bottleLabel?: string;
  flavor?: string;
  screenshotA?: string;
  screenshotB?: string;
  theme?: Theme;
  className?: string;
};

export default function ABTestMock({
  winner = 'B',
  lift = '+38%',
  metric = 'CVR',
  headlineA,
  headlineB,
  subhead,
  brand,
  bottleLabel,
  flavor,
  screenshotA,
  screenshotB,
  theme,
  className,
}: Props) {
  const shared = { brand, subhead, bottleLabel, flavor, theme, headlineA, headlineB };
  return (
    <div className={cn('p-4 sm:p-5', className)}>
      <div className="flex items-center justify-between">
        <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
          A/B test · headline · 21 days · 99% confidence
        </p>
        <span className="inline-flex items-center gap-1 rounded-pill bg-accentSoft px-2 py-0.5 text-[10px] font-medium text-accent">
          <Trophy size={10} />
          Winner: {winner} · {lift} {metric}
        </span>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
        <div
          className={cn(
            'overflow-hidden rounded-xl border',
            winner === 'A' ? 'border-accent shadow-soft' : 'border-hairline opacity-80'
          )}
        >
          <FunnelLandingMock variant="A" screenshot={screenshotA} {...shared} />
        </div>
        <div
          className={cn(
            'overflow-hidden rounded-xl border',
            winner === 'B' ? 'border-accent shadow-soft' : 'border-hairline opacity-80'
          )}
        >
          <FunnelLandingMock variant="B" screenshot={screenshotB} {...shared} />
        </div>
      </div>
    </div>
  );
}
