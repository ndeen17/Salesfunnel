import { motion } from 'framer-motion';

const steps = [
  {
    label: 'Research',
    body: 'Customer interviews, review-mining (Amazon, Reddit, TrustPilot), competitor teardowns, and voice-of-customer pulls. I write nothing until I have 50+ raw customer quotes.',
  },
  {
    label: 'Copy',
    body: 'Headlines, hooks, advertorials, VSL scripts, email flows, and CTAs — drafted against the actual language customers used in research.',
  },
  {
    label: 'Design',
    body: 'Page wireframes, ad concepts, email templates, and creator briefs. Either I design or I direct — most engagements I do both.',
  },
  {
    label: 'Test',
    body: 'One material A/B test per week. Headlines, offers, hero shots, checkout flow. Decisions get made on data, never on opinions.',
  },
  {
    label: 'Optimize',
    body: 'Weekly funnel health review across CVR, AOV, CAC, and ROAS. Ruthless about killing what doesn\'t work and doubling what does.',
  },
];

export default function Process() {
  return (
    <section className="container-x mt-20 sm:mt-24">
      <div className="mb-8">
        <p className="eyebrow">My process</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Research → Copy → Design → Test → Optimize.
        </h2>
        <p className="mt-3 max-w-[560px] text-muted">
          The same loop every brand goes through. Average time from kickoff to a
          tested, shipped funnel: 14 days.
        </p>
      </div>

      <ol className="divide-y divide-hairline border-y border-hairline">
        {steps.map((s, i) => (
          <motion.li
            key={s.label}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-2 py-6 sm:flex-row sm:gap-8"
          >
            <div className="flex-none sm:w-40">
              <span className="font-mono text-xs text-muted">
                {String(i + 1).padStart(2, '0')}
              </span>
              <p className="text-lg font-medium text-ink">{s.label}</p>
            </div>
            <p className="max-w-[560px] text-muted">{s.body}</p>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
