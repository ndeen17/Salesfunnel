import { ArrowUpRight } from 'lucide-react';
import { cn } from '../../lib/utils';

type Tile = {
  label: string;
  value: string;
  delta: string;
  sparkline: number[];
  positive?: boolean;
};

type FunnelStep = { step: string; value: string; pct: number };

type Props = {
  title?: string;
  range?: string;
  tiles?: Tile[];
  steps?: FunnelStep[];
  className?: string;
};

const defaultTiles: Tile[] = [
  { label: 'Conversion rate', value: '4.31%', delta: '+169%', sparkline: [12, 14, 13, 18, 22, 28, 34, 41, 43], positive: true },
  { label: 'Activation', value: '38.2%', delta: '+112%', sparkline: [12, 18, 22, 24, 28, 31, 33, 36, 38], positive: true },
  { label: 'CAC payback', value: '24d', delta: '-42%', sparkline: [54, 48, 44, 40, 36, 32, 28, 26, 24], positive: true },
  { label: 'CTR', value: '2.84%', delta: '+62%', sparkline: [18, 19, 21, 22, 24, 26, 27, 28, 28], positive: true },
];

const defaultSteps: FunnelStep[] = [
  { step: 'Ad impressions', value: '184,210', pct: 100 },
  { step: 'Landing visits', value: '5,236', pct: 62 },
  { step: 'Signup started', value: '1,418', pct: 38 },
  { step: 'Account activated', value: '894', pct: 24 },
  { step: 'Converted', value: '614', pct: 16 },
];

function Spark({ data }: { data: number[] }) {
  const w = 96;
  const h = 32;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const pts = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * w;
      const y = h - ((v - min) / range) * (h - 4) - 2;
      return `${x},${y}`;
    })
    .join(' ');
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-8 w-full" preserveAspectRatio="none">
      <polyline
        points={pts}
        fill="none"
        stroke="rgb(60, 95, 70)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polyline
        points={`${pts} ${w},${h} 0,${h}`}
        fill="rgb(60, 95, 70)"
        fillOpacity="0.08"
      />
    </svg>
  );
}

export default function DashboardMock({
  title = 'Funnel performance',
  range = 'Last 30 days',
  tiles = defaultTiles,
  steps = defaultSteps,
  className,
}: Props) {
  return (
    <div className={cn('p-5 sm:p-6', className)}>
      <div className="flex items-center justify-between border-b border-hairline pb-3">
        <div>
          <p className="text-[12px] font-semibold text-ink">{title}</p>
          <p className="font-mono text-[10px] uppercase tracking-wider text-muted">{range}</p>
        </div>
        <span className="rounded-pill border border-hairline px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-muted">
          Live
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {tiles.map((t) => (
          <div key={t.label} className="rounded-xl border border-hairline bg-white p-3">
            <p className="font-mono text-[9px] uppercase tracking-wider text-muted">{t.label}</p>
            <p className="mt-1 font-mono text-[18px] font-semibold text-ink">{t.value}</p>
            <span
              className={cn(
                'mt-1 inline-flex items-center gap-0.5 rounded-pill px-1.5 py-0.5 text-[9px] font-medium',
                t.positive ? 'bg-accentSoft text-accent' : 'bg-chip text-muted'
              )}
            >
              <ArrowUpRight size={10} />
              {t.delta}
            </span>
            <div className="mt-2">
              <Spark data={t.sparkline} />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-xl border border-hairline bg-chip/50 p-3">
        <p className="font-mono text-[9px] uppercase tracking-wider text-muted">
          Funnel breakdown · this week
        </p>
        <div className="mt-2 space-y-1.5">
          {steps.map((r) => (
            <div key={r.step} className="flex items-center gap-3">
              <span className="w-28 flex-none text-[10px] text-muted">{r.step}</span>
              <div className="flex-1">
                <div className="h-1.5 rounded-pill bg-hairline">
                  <div
                    className="h-1.5 rounded-pill bg-accent"
                    style={{ width: `${r.pct}%` }}
                  />
                </div>
              </div>
              <span className="w-16 flex-none text-right font-mono text-[10px] text-ink">
                {r.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
