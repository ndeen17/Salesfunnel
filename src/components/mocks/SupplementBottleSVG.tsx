import { cn } from '../../lib/utils';

type Props = {
  label?: string;
  flavor?: string;
  capColor?: string;
  bodyColor?: string;
  labelColor?: string;
  textColor?: string;
  className?: string;
};

export default function SupplementBottleSVG({
  label = 'VITAL\nGREENS',
  flavor = 'Daily Greens · 30 servings',
  capColor = '#3D3D3B',
  bodyColor = '#E1EBDE',
  labelColor = '#3C5F46',
  textColor = '#F8F8F6',
  className,
}: Props) {
  return (
    <svg
      viewBox="0 0 160 220"
      className={cn('h-full w-auto', className)}
      role="img"
      aria-label={`${label.replace('\n', ' ')} bottle`}
    >
      {/* cap */}
      <rect x="48" y="10" width="64" height="28" rx="6" fill={capColor} />
      <rect x="48" y="34" width="64" height="6" rx="2" fill={capColor} opacity="0.7" />
      {/* body */}
      <rect x="36" y="40" width="88" height="160" rx="14" fill={bodyColor} />
      {/* label */}
      <rect x="42" y="78" width="76" height="104" rx="6" fill={labelColor} />
      {/* label brand line */}
      <rect x="50" y="86" width="60" height="2" rx="1" fill={textColor} opacity="0.5" />
      <text
        x="80"
        y="128"
        textAnchor="middle"
        fontFamily="Geist, sans-serif"
        fontWeight="700"
        fontSize="16"
        fill={textColor}
      >
        {label.split('\n').map((line, i) => (
          <tspan key={i} x="80" dy={i === 0 ? 0 : 18}>
            {line}
          </tspan>
        ))}
      </text>
      <text
        x="80"
        y="170"
        textAnchor="middle"
        fontFamily="Geist Mono, monospace"
        fontSize="6"
        fill={textColor}
        opacity="0.8"
      >
        {flavor}
      </text>
      {/* base shadow */}
      <ellipse cx="80" cy="208" rx="44" ry="4" fill="#000" opacity="0.06" />
    </svg>
  );
}
