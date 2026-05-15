import { cn } from '../../lib/utils';

type Props = {
  from?: string;
  subject?: string;
  preheader?: string;
  body?: string;
  cta?: string;
  time?: string;
  className?: string;
};

export default function EmailMock({
  from = 'Nurudeen',
  subject = 'A quick note about the next step.',
  preheader = 'Two minutes. One decision. Then you\'re done.',
  body = 'Hey {{first_name}},\n\nA short one today.\n\nThe thing you were trying to get done last week — there\'s a shorter way.\n\nI walked through it below.',
  cta = 'See the shortcut',
  time = '2 min read',
  className,
}: Props) {
  const initials = (from.match(/[A-Z]/g) ?? ['B']).slice(0, 2).join('') || 'BR';
  return (
    <div className={cn('rounded-2xl border border-hairline bg-white p-4 sm:p-5', className)}>
      <div className="flex items-center justify-between gap-2 border-b border-hairline pb-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-bg font-mono text-[10px] font-semibold">
            {initials}
          </span>
          <div className="leading-tight">
            <p className="text-[12px] font-semibold text-ink">{from}</p>
            <p className="font-mono text-[10px] text-muted">to me · {time}</p>
          </div>
        </div>
        <span className="font-mono text-[9px] uppercase tracking-wider text-muted">Inbox</span>
      </div>
      <h4 className="mt-3 text-[14px] font-semibold leading-snug text-ink">{subject}</h4>
      <p className="mt-1 text-[11px] text-muted">{preheader}</p>
      <div className="mt-3 whitespace-pre-line text-[12px] leading-relaxed text-ink/85">
        {body}
      </div>
      <button
        type="button"
        className="mt-4 rounded-pill bg-ink px-3 py-1.5 text-[11px] font-semibold text-bg"
      >
        {cta} →
      </button>
    </div>
  );
}
