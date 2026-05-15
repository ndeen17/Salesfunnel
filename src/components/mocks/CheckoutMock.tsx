import { Check } from 'lucide-react';
import { cn } from '../../lib/utils';

type Props = {
  brand?: string;
  product?: string;
  price?: string;
  bumpLabel?: string;
  bumpPrice?: string;
  upsellLabel?: string;
  upsellPrice?: string;
  className?: string;
};

export default function CheckoutMock({
  brand = 'VitalGreens',
  product = 'Daily Greens · 3-month supply',
  price = '$87.00',
  bumpLabel = 'Add Probiotic Boost (60% off)',
  bumpPrice = '+$14.00',
  upsellLabel = '3-month auto-refill — save $36',
  upsellPrice = 'Most popular',
  className,
}: Props) {
  return (
    <div className={cn('p-5 sm:p-6', className)}>
      <div className="flex items-center justify-between">
        <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
          {brand} · Secure checkout
        </p>
        <p className="font-mono text-[10px] text-muted">Step 2 of 3</p>
      </div>

      <div className="mt-3 flex items-center gap-1">
        {[1, 2, 3].map((s) => (
          <div
            key={s}
            className={cn(
              'h-1 flex-1 rounded-pill',
              s <= 2 ? 'bg-ink' : 'bg-hairline'
            )}
          />
        ))}
      </div>

      <div className="mt-5 space-y-3">
        <div className="flex items-center justify-between rounded-xl border border-hairline px-3 py-2.5">
          <div>
            <p className="text-[12px] font-medium text-ink">{product}</p>
            <p className="text-[10px] text-muted">Free shipping · 60-day guarantee</p>
          </div>
          <p className="font-mono text-[12px] font-semibold text-ink">{price}</p>
        </div>

        {/* Order bump */}
        <label className="flex cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed border-accent bg-accentSoft/60 px-3 py-2.5">
          <span className="flex h-4 w-4 flex-none items-center justify-center rounded border-2 border-accent bg-white">
            <Check size={10} className="text-accent" />
          </span>
          <div className="flex-1">
            <p className="text-[11px] font-semibold text-accent">{bumpLabel}</p>
            <p className="text-[10px] text-muted">One-time offer · not shown again</p>
          </div>
          <p className="font-mono text-[11px] font-semibold text-accent">{bumpPrice}</p>
        </label>

        {/* Upsell highlight */}
        <div className="rounded-xl border border-ink/20 bg-ink/[0.03] px-3 py-2.5">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-medium text-ink">{upsellLabel}</p>
            <span className="rounded-pill bg-ink px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-wider text-bg">
              {upsellPrice}
            </span>
          </div>
          <p className="mt-1 text-[10px] text-muted">Cancel anytime · pause when traveling</p>
        </div>
      </div>

      <button
        type="button"
        className="mt-5 w-full rounded-pill bg-ink py-2.5 text-[12px] font-semibold text-bg"
      >
        Complete order →
      </button>
      <p className="mt-2 text-center font-mono text-[9px] uppercase tracking-wider text-muted">
        🔒 256-bit SSL · powered by Shopify
      </p>
    </div>
  );
}
