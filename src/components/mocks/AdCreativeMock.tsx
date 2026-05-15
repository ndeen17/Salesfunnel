import Avatar from 'boring-avatars';
import { Bookmark, MessageCircle, MoreHorizontal, Share2, ThumbsUp } from 'lucide-react';
import { cn } from '../../lib/utils';
import SupplementBottleSVG from './SupplementBottleSVG';

export type AdAngle = 'problem' | 'social-proof' | 'authority' | 'curiosity';

type Props = {
  angle?: AdAngle;
  hook?: string;
  headline?: string;
  cta?: string;
  brand?: string;
  bottleLabel?: string;
  image?: string;
  theme?: {
    capColor?: string;
    bodyColor?: string;
    labelColor?: string;
    textColor?: string;
  };
  bg?: string;
  className?: string;
};

function hashSeed(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

function fakeStat(seed: string, min: number, max: number): string {
  const v = min + (hashSeed(seed) % (max - min));
  if (v >= 1000) return `${(v / 1000).toFixed(1).replace('.0', '')}K`;
  return v.toString();
}

const dtcAngleDefaults: Record<AdAngle, { hook: string; headline: string; cta: string }> = {
  problem: {
    hook: '3pm energy crash?',
    headline: 'One scoop. No coffee jitters. No sugar crash.',
    cta: 'Try risk-free →',
  },
  'social-proof': {
    hook: '12,418 reviews can\'t be wrong',
    headline: 'The greens powder #1 trusted by health pros.',
    cta: 'Shop now →',
  },
  authority: {
    hook: 'Formulated by Dr. Patel, MD',
    headline: '21 superfoods backed by 14 clinical studies.',
    cta: 'See the research →',
  },
  curiosity: {
    hook: 'The "5pm trick" Olympic athletes use',
    headline: 'Why this 60-second routine is replacing morning coffee.',
    cta: 'Watch the story →',
  },
};

const genericAngleDefaults: Record<AdAngle, { hook: string; headline: string; cta: string }> = {
  problem: {
    hook: 'Stuck doing it the slow way?',
    headline: 'The shortcut your team is already googling.',
    cta: 'See how →',
  },
  'social-proof': {
    hook: 'Quietly used by 8,000+ teams',
    headline: 'The tool people switch to and never leave.',
    cta: 'Start free →',
  },
  authority: {
    hook: 'Built with operators who do this daily',
    headline: 'Designed by the people you\'d hire — not committees.',
    cta: 'See the approach →',
  },
  curiosity: {
    hook: 'The 60-second move teams are stealing',
    headline: 'Why this small change is replacing a whole workflow.',
    cta: 'Watch a demo →',
  },
};

export default function AdCreativeMock({
  angle = 'problem',
  hook,
  headline,
  cta,
  brand,
  bottleLabel,
  image,
  theme,
  bg = 'linear-gradient(145deg, #F2EFE6 0%, #E1EBDE 100%)',
  className,
}: Props) {
  const isDTC = bottleLabel !== undefined;
  const d = (isDTC ? dtcAngleDefaults : genericAngleDefaults)[angle];
  const resolvedBrand = brand ?? (isDTC ? 'VITALGREENS' : 'BRAND');
  const resolvedHook = hook ?? d.hook;
  const resolvedHeadline = headline ?? d.headline;
  const resolvedCta = (cta ?? d.cta).replace(/\s*[\u2192\u279D]\s*$/u, '').trim();
  const accent = theme?.labelColor ?? '#1F2530';
  const palette = [
    theme?.labelColor ?? '#1F2530',
    theme?.capColor ?? '#3A4252',
    theme?.bodyColor ?? '#E1EBDE',
    theme?.textColor ?? '#F8F8F6',
    '#A6B0BE',
  ];
  const domain = `${resolvedBrand.toLowerCase().replace(/[^a-z0-9]/g, '')}.com`;
  const seed = `${resolvedBrand}-${angle}`;
  const likes = fakeStat(seed + 'l', 480, 6800);
  const comments = fakeStat(seed + 'c', 24, 320);
  const shares = fakeStat(seed + 's', 18, 240);
  return (
    <div
      className={cn(
        'relative flex w-full flex-col overflow-hidden rounded-2xl border border-hairline bg-white shadow-soft',
        className
      )}
    >
      {/* Post header */}
      <div className="flex items-start justify-between gap-2 px-3 pt-3 pb-2">
        <div className="flex items-start gap-2 min-w-0">
          <div className="h-9 w-9 flex-shrink-0 overflow-hidden rounded-full ring-1 ring-black/5">
            <Avatar size={36} name={resolvedBrand} variant="beam" colors={palette} square={false} />
          </div>
          <div className="min-w-0 leading-tight">
            <p className="truncate text-[12px] font-semibold text-ink">{resolvedBrand}</p>
            <p className="mt-0.5 flex items-center gap-1 font-mono text-[9px] uppercase tracking-wider text-muted">
              <span>Sponsored</span>
              <span aria-hidden>·</span>
              <span aria-hidden className="inline-flex h-2.5 w-2.5 items-center justify-center rounded-full border border-muted/60 text-[7px] leading-none">
                i
              </span>
            </p>
          </div>
        </div>
        <button type="button" aria-label="More" className="flex-shrink-0 rounded-full p-1 text-muted hover:bg-chip">
          <MoreHorizontal size={16} />
        </button>
      </div>

      {/* Caption */}
      <p className="px-3 pb-2 text-[12px] leading-snug text-ink">
        <span className="font-semibold">{resolvedHook}</span>{' '}
        <span className="text-muted">{resolvedHeadline}</span>
      </p>

      {/* Hero image — square */}
      <div className="relative aspect-square w-full overflow-hidden bg-chip" style={{ background: bg }}>
        {image ? (
          <img
            src={image}
            alt={`${resolvedBrand} — ${angle}`}
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
        ) : isDTC ? (
          <div className="absolute inset-0 flex items-center justify-center p-6">
            <div className="h-[78%] w-auto">
              <SupplementBottleSVG label={bottleLabel!} {...theme} />
            </div>
          </div>
        ) : (
          <>
            <div className="absolute inset-0">
              <Avatar size="100%" name={seed} variant="marble" colors={palette} square />
            </div>
            <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/65 via-black/25 to-transparent" />
            <div className="absolute left-4 right-4 bottom-4">
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/80">
                {resolvedHook}
              </p>
              <h4 className="mt-1.5 line-clamp-3 text-[17px] font-bold leading-[1.1] tracking-tight text-white">
                {resolvedHeadline}
              </h4>
            </div>
          </>
        )}
      </div>

      {/* Meta-style CTA card */}
      <div className="flex items-center justify-between gap-3 border-t border-hairline bg-chip/60 px-3 py-2.5">
        <div className="min-w-0">
          <p className="truncate font-mono text-[9px] uppercase tracking-wider text-muted">
            {domain}
          </p>
          <h5 className="line-clamp-2 text-[12px] font-semibold leading-tight text-ink">
            {resolvedHeadline}
          </h5>
        </div>
        <button
          type="button"
          className="flex-shrink-0 rounded-md border border-hairline bg-white px-3 py-1.5 text-[11px] font-semibold shadow-soft"
          style={{ color: accent }}
        >
          {resolvedCta}
        </button>
      </div>

      {/* Engagement bar */}
      <div className="flex items-center justify-between border-t border-hairline px-3 py-2 text-muted">
        <div className="flex items-center gap-1 text-[10px]">
          <span
            className="flex h-3.5 w-3.5 items-center justify-center rounded-full"
            style={{ background: accent }}
          >
            <ThumbsUp size={8} className="text-white" fill="currentColor" />
          </span>
          <span>{likes}</span>
        </div>
        <div className="flex items-center gap-3 text-[10px]">
          <span className="flex items-center gap-1">
            <MessageCircle size={11} />
            {comments}
          </span>
          <span className="flex items-center gap-1">
            <Share2 size={11} />
            {shares}
          </span>
          <Bookmark size={11} className="ml-1" />
        </div>
      </div>
    </div>
  );
}

