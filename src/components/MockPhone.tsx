import type { ReactNode } from 'react';
import { cn } from '../lib/utils';

export default function MockPhone({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'mx-auto w-full max-w-[260px] rounded-[28px] border border-hairline bg-ink p-2 shadow-soft',
        className
      )}
    >
      <div className="relative overflow-hidden rounded-[22px] bg-white">
        <div className="flex items-center justify-between px-4 pt-2 text-[10px] font-medium text-ink">
          <span>9:41</span>
          <span className="font-mono tracking-wider">●●●●</span>
        </div>
        <div className="px-3 pb-3 pt-2">{children}</div>
      </div>
    </div>
  );
}
