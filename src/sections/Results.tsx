import { motion } from 'framer-motion';

const tiles = [
  { label: 'Funnels shipped', value: '5', note: 'across SaaS, AI, DTC, nonprofit' },
  { label: 'Avg CVR lift', value: '+147%', note: 'on cold traffic' },
  { label: 'Users in funnels', value: '+180k', note: 'in the last 12 months' },
  { label: 'Emails written', value: '94', note: 'across 23 lifecycle flows' },
];

export default function Results() {
  return (
    <section className="container-x mt-16 sm:mt-20">
      <div className="rounded-3xl border border-hairline bg-white">
        <div className="grid grid-cols-2 divide-hairline sm:grid-cols-4 sm:divide-x">
          {tiles.map((t, i) => (
            <motion.div
              key={t.label}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="border-hairline p-5 [&:nth-child(-n+2)]:border-b sm:[&:nth-child(-n+2)]:border-b-0 [&:nth-child(2n+1)]:border-r sm:[&:nth-child(2n+1)]:border-r-0"
            >
              <p className="font-mono text-[28px] font-semibold tracking-tight text-ink sm:text-[32px]">
                {t.value}
              </p>
              <p className="mt-1 text-sm font-medium text-ink">{t.label}</p>
              <p className="text-xs text-muted">{t.note}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
