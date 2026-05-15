import { Check, Star } from 'lucide-react';
import { cn } from '../../lib/utils';
import SupplementBottleSVG from './SupplementBottleSVG';

export type LandingVariant = 'A' | 'B';

type Theme = {
  capColor?: string;
  bodyColor?: string;
  labelColor?: string;
  textColor?: string;
};

type Props = {
  variant?: LandingVariant;
  brand?: string;
  headlineA?: string;
  headlineB?: string;
  subhead?: string;
  bullets?: string[];
  cta?: string;
  bottleLabel?: string;
  flavor?: string;
  badge?: string;
  footerNote?: string;
  screenshot?: string;
  theme?: Theme;
  className?: string;
};

const DTC_BULLETS = [
  '21 organic superfoods + probiotics',
  'No bloating, no chalky aftertaste',
  'Third-party tested in the USA',
  '60-day money-back guarantee',
];
const GENERIC_BULLETS = [
  'Built for the people you\'re actually trying to reach',
  'Onboards in under 60 seconds',
  'Integrates with the stack you already run',
  'Cancel any time — no lock-in',
];

export default function FunnelLandingMock({
  variant = 'A',
  brand = 'Brand',
  headlineA = 'A clearer promise. A faster path to the action that matters.',
  headlineB = 'One page. One promise. One thing to do next.',
  subhead = 'A landing page built around a single outcome — not a feature list.',
  bullets,
  cta,
  bottleLabel,
  flavor,
  badge,
  footerNote,
  screenshot,
  theme,
  className,
}: Props) {
  const isDTC = bottleLabel !== undefined;
  const resolvedBullets = bullets ?? (isDTC ? DTC_BULLETS : GENERIC_BULLETS);
  const resolvedCta = cta ?? (isDTC ? 'Claim 30% off — today only' : 'Start free');
  const resolvedBadge = badge ?? (isDTC ? '★ 4.9 · 12,418 reviews' : 'Trusted by growing teams');
  const resolvedFooter =
    footerNote ?? (isDTC ? 'FREE SHIPPING · 60-DAY GUARANTEE · VISA · MC · AMEX' : 'NO CREDIT CARD · CANCEL ANY TIME · SOC 2 READY');
  const headline = variant === 'A' ? headlineA : headlineB;
  const wordmark = (brand || 'Brand').toUpperCase();
  const initials = wordmark.replace(/[^A-Z0-9]/gi, '').slice(0, 2) || 'BR';
  const accent = theme?.labelColor ?? '#1F2530';
  const surface = theme?.textColor ?? '#F8F8F6';
  const navItems = isDTC
    ? ['Shop', 'Science', 'Reviews', 'Journal']
    : ['Product', 'Pricing', 'Customers', 'Docs'];
  return (
    <div className={cn('flex flex-col text-ink', className)}>
      {/* Top nav */}
      <div className="flex items-center justify-between gap-3 border-b border-hairline px-5 py-3 sm:px-7">
        <div className="flex items-center gap-2">
          <span
            className="flex h-6 w-6 items-center justify-center rounded-md font-mono text-[9px] font-bold"
            style={{ background: accent, color: surface }}
          >
            {initials}
          </span>
          <span className="text-[12px] font-semibold tracking-tight">{brand}</span>
        </div>
        <div className="hidden items-center gap-4 text-[10px] text-muted sm:flex">
          {navItems.map((n) => (
            <span key={n}>{n}</span>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden text-[10px] text-muted sm:inline">Sign in</span>
          <button
            type="button"
            className="rounded-pill bg-ink px-2.5 py-1 text-[10px] font-semibold text-bg"
          >
            {isDTC ? 'Shop' : 'Get started'}
          </button>
        </div>
      </div>
      <div className="grid grid-cols-5 gap-4 px-5 py-6 sm:px-7 sm:py-8">
      <div className="col-span-5 lg:col-span-3 flex flex-col justify-center">
        <div className="inline-flex w-fit items-center gap-1.5 rounded-pill bg-accentSoft px-2 py-0.5 text-[10px] font-medium text-accent">
          <Star size={10} fill="currentColor" />
          {resolvedBadge}
        </div>
        <h3 className="mt-3 text-[18px] font-semibold leading-[1.15] tracking-tight sm:text-[22px]">
          {headline}
        </h3>
        <p className="mt-2 text-[11px] leading-snug text-muted sm:text-[12px]">{subhead}</p>
        <ul className="mt-3 space-y-1.5">
          {resolvedBullets.map((b) => (
            <li key={b} className="flex items-start gap-1.5 text-[11px] leading-snug text-ink">
              <Check size={12} className="mt-0.5 flex-none text-accent" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="mt-4 w-fit rounded-pill bg-ink px-3.5 py-2 text-[11px] font-semibold text-bg shadow-soft"
        >
          {resolvedCta} →
        </button>
        <div className="mt-2 flex items-center gap-2 text-[9px] font-mono uppercase tracking-wider text-muted">
          <span>{resolvedFooter}</span>
        </div>
      </div>
      <div className="col-span-5 lg:col-span-2 flex items-center justify-center rounded-xl bg-chip p-2">
        {isDTC ? (
          <SupplementBottleSVG label={bottleLabel!} flavor={flavor} {...theme} />
        ) : screenshot ? (
          <div className="w-full overflow-hidden rounded-lg border border-hairline bg-white shadow-soft">
            <div className="flex items-center gap-1 border-b border-hairline bg-chip/60 px-2 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ED6A5E]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#F4BF4F]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#61C554]" />
              <span className="ml-2 truncate font-mono text-[8px] uppercase tracking-wider text-muted">
                {brand.toLowerCase().replace(/\s+/g, '')}.com
              </span>
            </div>
            <img
              src={screenshot}
              alt={`${brand} product screenshot`}
              className="block aspect-[4/3] w-full object-cover object-top"
              loading="lazy"
            />
          </div>
        ) : (
          <ProductCardMock brand={wordmark} theme={theme} />
        )}
      </div>
      <div className="col-span-5 mt-1 flex items-center justify-between border-t border-hairline pt-3 text-[9px] uppercase tracking-wider text-muted">
        <span className="font-mono">{brand.toLowerCase().replace(/\s+/g, '')}.com</span>
        <span className="inline-flex items-center gap-1">
          <span
            className={cn(
              'rounded-pill px-1.5 py-0.5 font-mono',
              variant === 'A' ? 'bg-chip text-ink' : 'bg-accentSoft text-accent'
            )}
          >
            Variant {variant}
          </span>
        </span>
      </div>
      </div>
    </div>
  );
}

function ProductCardMock({ brand, theme }: { brand: string; theme?: Theme }) {
  const bg = theme?.bodyColor ?? '#EEF1F4';
  const accent = theme?.labelColor ?? '#1F2530';
  const text = theme?.textColor ?? '#0E1116';
  return (
    <div
      className="relative flex aspect-[3/4] w-[88%] flex-col overflow-hidden rounded-xl border border-hairline shadow-soft"
      style={{ background: bg }}
    >
      <div className="flex items-center justify-between px-3 pt-2.5">
        <div className="flex gap-1">
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent, opacity: 0.7 }} />
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent, opacity: 0.4 }} />
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent, opacity: 0.2 }} />
        </div>
        <span className="font-mono text-[7px] uppercase tracking-wider" style={{ color: accent, opacity: 0.6 }}>
          v1.0
        </span>
      </div>
      <div className="flex flex-1 flex-col items-center justify-center gap-2 px-3">
        <div
          className="flex h-10 w-10 items-center justify-center rounded-lg"
          style={{ background: accent }}
        >
          <span className="font-mono text-[10px] font-bold" style={{ color: text }}>
            {brand.slice(0, 2)}
          </span>
        </div>
        <div className="text-center font-semibold leading-tight tracking-tight" style={{ color: accent, fontSize: '11px' }}>
          {brand}
        </div>
        <div className="mt-1 flex w-full flex-col gap-1">
          <div className="h-1 w-full rounded-full" style={{ background: accent, opacity: 0.15 }} />
          <div className="h-1 w-3/4 rounded-full" style={{ background: accent, opacity: 0.15 }} />
          <div className="h-1 w-1/2 rounded-full" style={{ background: accent, opacity: 0.15 }} />
        </div>
      </div>
      <div className="px-3 pb-2.5">
        <div className="rounded-md py-1 text-center font-mono text-[8px] uppercase tracking-wider" style={{ background: accent, color: text }}>
          Open app
        </div>
      </div>
    </div>
  );
}

