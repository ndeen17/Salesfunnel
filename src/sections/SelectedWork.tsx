import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { cases } from '../data/cases';
import CaseCover from '../components/CaseCover';

export default function SelectedWork() {
  const featured = cases.filter((c) => c.primary);
  return (
    <section className="container-x mt-20 sm:mt-24">
      <div className="mb-8 flex items-end justify-between">
        <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Selected work
        </h2>
        <Link
          to="/work"
          className="text-sm font-medium text-muted underline decoration-hairline underline-offset-4 transition hover:text-ink hover:decoration-ink"
        >
          View all
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-10">
        {featured.map((c, i) => (
          <motion.article
            key={c.slug}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="group flex flex-col"
          >
            <Link to={`/work/${c.slug}`} aria-label={`Open ${c.brand} case study`}>
              <CaseCover c={c} variant="A" />
            </Link>

            <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs uppercase tracking-wide text-muted">
              <span>{c.brand}</span>
              <span aria-hidden="true">·</span>
              <span>{c.category}</span>
              <span aria-hidden="true">·</span>
              <span>{c.year}</span>
            </div>

            <Link to={`/work/${c.slug}`}>
              <h3 className="mt-1 text-xl font-medium leading-snug text-ink transition group-hover:underline group-hover:decoration-ink group-hover:underline-offset-4 sm:text-[22px]">
                {c.tagline}
              </h3>
            </Link>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-pill border border-hairline bg-white px-3 py-1 font-mono text-xs">
                <span className="text-muted">{c.headlineMetric.label}</span>
                <span className="text-muted line-through decoration-hairline">
                  {c.headlineMetric.before}
                </span>
                <span aria-hidden="true" className="text-muted">→</span>
                <span className="font-semibold text-ink">{c.headlineMetric.after}</span>
                <span className="rounded-pill bg-accentSoft px-1.5 py-0.5 text-[10px] font-medium text-accent">
                  {c.headlineMetric.delta}
                </span>
              </span>
              <Link
                to={`/work/${c.slug}`}
                className="inline-flex items-center gap-1 text-sm font-medium text-ink underline decoration-hairline underline-offset-4 transition hover:decoration-ink"
              >
                Read case study
                <ArrowRight size={14} className="transition group-hover:translate-x-0.5" />
              </Link>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
