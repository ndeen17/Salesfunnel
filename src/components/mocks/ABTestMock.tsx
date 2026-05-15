import { Trophy, Check, X } from 'lucide-react';
import { cn } from '../../lib/utils';
import SupplementBottleSVG from './SupplementBottleSVG';
import type { LandingVariant } from './FunnelLandingMock';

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

function parseLift(lift: string): number {
  const m = lift.match(/-?\d+(\.\d+)?/);
  return m ? parseFloat(m[0]) : 0;
}

export default function ABTestMock({
  winner = 'B',
  lift = '+38%',
  metric = 'CVR',
  headlineA = 'Variant A headline',
  headlineB = 'Variant B headline',
  subhead,
  brand = 'Brand',
  bottleLabel,
  flavor,
  screenshotA,
  screenshotB,
  theme,
  className,
}: Props) {
  const isDTC = bottleLabel !== undefined;
  const domain = `${brand.toLowerCase().replace(/[^a-z0-9]/g, '')}.com`;
  const liftPct = Math.min(Math.max(parseLift(lift), 0), 100);
  // Base rate cosmetic, just for the bar visualization
  const aBar = 32;
  const bBar = winner === 'B' ? Math.min(aBar + liftPct * 0.8, 92) : Math.max(aBar - liftPct * 0.4, 8);
  const winBar = winner === 'A' ? Math.min(aBar + liftPct * 0.8, 92) : bBar;
  const loseBar = winner === 'A' ? bBar : aBar;
  const accent = theme?.labelColor ?? '#1F2530';

  const variants: Array<{
    id: LandingVariant;
    headline: string;
    screenshot?: string;
    isWinner: boolean;
    barPct: number;
  }> = [
    {
      id: 'A',
      headline: headlineA,
      screenshot: screenshotA,
      isWinner: winner === 'A',
      barPct: winner === 'A' ? winBar : loseBar,
    },
    {
      id: 'B',
      headline: headlineB,
      screenshot: screenshotB,
      isWinner: winner === 'B',
      barPct: winner === 'B' ? winBar : loseBar,
    },
  ];

  return (
    <div className={cn('p-4 sm:p-6', className)}>
      {/* Experiment header */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-hairline pb-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
            Experiment · headline test
          </p>
          <h3 className="mt-1 text-[15px] font-semibold tracking-tight text-ink sm:text-[16px]">
            Which headline drives more {metric.toLowerCase()}?
          </h3>
          <p className="mt-0.5 font-mono text-[10px] text-muted">
            21 days · 14,200 sessions · 99% confidence
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="rounded-xl border border-hairline bg-chip/40 px-3 py-2 text-right">
            <p className="font-mono text-[9px] uppercase tracking-wider text-muted">Lift</p>
            <p className="text-[18px] font-semibold leading-none tracking-tight" style={{ color: accent }}>
              {lift}
            </p>
            <p className="mt-0.5 font-mono text-[9px] uppercase tracking-wider text-muted">{metric}</p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-pill bg-accentSoft px-2.5 py-1 text-[10px] font-semibold text-accent">
            <Trophy size={11} />
            Winner: {winner}
          </span>
        </div>
      </div>

      {/* Variants */}
      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
        {variants.map((v) => (
          <div
            key={v.id}
            className={cn(
              'relative flex flex-col overflow-hidden rounded-xl border bg-white transition',
              v.isWinner
                ? 'border-accent shadow-soft ring-1 ring-accent/30'
                : 'border-hairline opacity-90'
            )}
          >
            {/* Card header */}
            <div className="flex items-center justify-between border-b border-hairline bg-chip/40 px-3 py-2">
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    'flex h-5 w-5 items-center justify-center rounded-md font-mono text-[10px] font-bold',
                    v.isWinner ? 'bg-accent text-white' : 'bg-ink/80 text-bg'
                  )}
                >
                  {v.id}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-muted">
                  Variant {v.id}
                </span>
              </div>
              {v.isWinner ? (
                <span className="inline-flex items-center gap-1 rounded-pill bg-accentSoft px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-wider text-accent">
                  <Check size={9} /> winner
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-pill bg-chip px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-wider text-muted">
                  <X size={9} /> control
                </span>
              )}
            </div>

            {/* Headline under test */}
            <div className="px-4 pb-3 pt-3">
              <p className="font-mono text-[8px] uppercase tracking-[0.15em] text-muted">
                Headline tested
              </p>
              <p className="mt-1 line-clamp-2 text-[13px] font-semibold leading-snug tracking-tight text-ink sm:text-[14px]">
                {v.headline}
              </p>
            </div>

            {/* Visual */}
            <div className="mx-3 mb-3 overflow-hidden rounded-lg border border-hairline bg-chip/30">
              {isDTC ? (
                <div className="flex aspect-[4/3] items-center justify-center p-4">
                  <SupplementBottleSVG label={bottleLabel!} flavor={flavor} {...theme} />
                </div>
              ) : v.screenshot ? (
                <div className="bg-white">
                  <div className="flex items-center gap-1 border-b border-hairline bg-chip/60 px-2 py-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#ED6A5E]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[#F4BF4F]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[#61C554]" />
                    <span className="ml-2 truncate font-mono text-[8px] uppercase tracking-wider text-muted">
                      {domain}
                    </span>
                  </div>
                  <img
                    src={v.screenshot}
                    alt={`${brand} variant ${v.id}`}
                    className="block aspect-[4/3] w-full object-cover object-top"
                    loading="lazy"
                  />
                </div>
              ) : (
                <div
                  className="flex aspect-[4/3] items-center justify-center"
                  style={{ background: theme?.bodyColor ?? '#EEF1F4', color: accent }}
                >
                  <span className="font-mono text-[10px] uppercase tracking-wider opacity-60">
                    {domain}
                  </span>
                </div>
              )}
            </div>

            {/* Metric bar */}
            <div className="border-t border-hairline px-4 py-3">
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-[9px] uppercase tracking-wider text-muted">
                  {metric}
                </span>
                <span
                  className={cn(
                    'font-mono text-[11px] font-semibold tabular-nums',
                    v.isWinner ? 'text-accent' : 'text-ink'
                  )}
                >
                  {v.barPct.toFixed(1)}%
                </span>
              </div>
              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-chip">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${v.barPct}%`,
                    background: v.isWinner ? accent : '#A6B0BE',
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {subhead ? (
        <p className="mt-4 text-[11px] leading-relaxed text-muted">{subhead}</p>
      ) : null}
    </div>
  );
}
