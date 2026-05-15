import type { ReactNode } from 'react';
import { cn } from '../lib/utils';

type Props = {
  url?: string;
  children: ReactNode;
  className?: string;
  contentClassName?: string;
};

export default function MockBrowser({
  url = 'brand.com',
  children,
  className,
  contentClassName,
}: Props) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-2xl border border-hairline bg-white shadow-soft',
        className
      )}
    >
      <div className="flex items-center gap-3 border-b border-hairline bg-chip/70 px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ED6A5E]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#F4BF4F]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#61C554]" />
        </div>
        <div className="flex-1 truncate rounded-md border border-hairline bg-white px-2.5 py-1 text-center font-mono text-[11px] text-muted">
          {url}
        </div>
      </div>
      <div className={cn('bg-white', contentClassName)}>{children}</div>
    </div>
  );
}
