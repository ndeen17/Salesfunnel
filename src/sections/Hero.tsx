import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const stackChips = [
  { src: 'WB', label: 'Webflow' },
  { src: 'PH', label: 'PostHog' },
  { src: 'CI', label: 'Customer.io' },
  { src: 'KL', label: 'Klaviyo' },
  { src: 'FG', label: 'Figma' },
];

function Chip({ src, label }: { src: string; label: string }) {
  return (
    <span className="chip mx-0.5 underline decoration-hairline decoration-2 underline-offset-4 transition hover:decoration-ink">
      <span className="inline-flex h-4 w-4 items-center justify-center rounded-sm bg-ink font-mono text-[8px] font-semibold text-bg">
        {src}
      </span>
      <span className="text-ink">{label}</span>
    </span>
  );
}

export default function Hero() {
  return (
    <section className="container-x pt-12 sm:pt-20">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="eyebrow">Sales funnel strategist</p>
        <h1 className="mt-4 break-words text-[32px] font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl md:text-[56px]">
          I design sales funnels
          <br />
          that <span className="italic text-accent">actually</span> convert.
        </h1>

        <p className="mt-6 max-w-[640px] text-lg leading-[1.55] text-muted sm:text-xl">
          I'm Nurudeen — a sales funnel strategist for AI products, SaaS,
          consumer apps, and DTC brands. I write the copy, brief the creative,
          build the pages, wire the analytics, and run the A/B tests until the
          numbers move.
        </p>
        <p className="mt-4 max-w-[640px] text-lg leading-[1.55] text-muted sm:text-xl">
          Funnels live on the web for{' '}
          <Link
            to="/work/artemis-hiring"
            className="font-medium text-ink underline decoration-hairline underline-offset-4 transition hover:decoration-ink"
          >
            Artemis Hiring
          </Link>
          ,{' '}
          <Link
            to="/work/reeka"
            className="font-medium text-ink underline decoration-hairline underline-offset-4 transition hover:decoration-ink"
          >
            Reeka
          </Link>
          ,{' '}
          <Link
            to="/work/oruko-mi"
            className="font-medium text-ink underline decoration-hairline underline-offset-4 transition hover:decoration-ink"
          >
            Orukọ-mi
          </Link>
          , and{' '}
          <Link
            to="/work/deception-detection"
            className="font-medium text-ink underline decoration-hairline underline-offset-4 transition hover:decoration-ink"
          >
            Pathfinders for Hope
          </Link>
          .
        </p>
        <p className="mt-4 max-w-[640px] text-lg leading-[1.55] text-muted sm:text-xl">
          The stack I live in:{' '}
          {stackChips.map((c, i) => (
            <span key={c.label}>
              <Chip src={c.src} label={c.label} />
              {i < stackChips.length - 1 ? ' ' : ''}
            </span>
          ))}
          .
        </p>
        <p className="mt-4 max-w-[640px] text-lg leading-[1.55] text-muted sm:text-xl">
          Five funnels shipped. <span className="text-ink">+180k</span> users moved
          through them. <span className="text-ink">127</span> ads tested.
          <span className="text-ink"> 41</span> landing variants in the air.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link to="/work" className="btn-dark">
            See case studies <ArrowRight size={16} className="ml-1" />
          </Link>
          <a href="#audit" className="btn-ghost">
            Get a free funnel audit
          </a>
        </div>
      </motion.div>
    </section>
  );
}
