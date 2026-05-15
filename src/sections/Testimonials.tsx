import { motion } from 'framer-motion';
import { cases } from '../data/cases';

export default function Testimonials() {
  return (
    <section className="container-x mt-20 sm:mt-24">
      <div className="mb-8">
        <p className="eyebrow">What founders say</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          A line or two from the people who hired me.
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {cases.filter((c) => c.primary).slice(0, 3).map((c, i) => (
          <motion.figure
            key={c.slug}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between rounded-2xl border border-hairline bg-white p-5"
          >
            <blockquote className="text-[15px] leading-relaxed text-ink">
              "{c.testimonial.quote}"
            </blockquote>
            <figcaption className="mt-5 border-t border-hairline pt-4">
              <p className="text-sm font-medium text-ink">{c.testimonial.name}</p>
              <p className="text-xs text-muted">{c.testimonial.role}</p>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
