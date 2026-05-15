import { motion } from 'framer-motion';
import AdCreativeMock from '../components/mocks/AdCreativeMock';
import EmailMock from '../components/mocks/EmailMock';
import MockBrowser from '../components/MockBrowser';
import DashboardMock from '../components/mocks/DashboardMock';
import CheckoutMock from '../components/mocks/CheckoutMock';
import { cases, getCase } from '../data/cases';

export default function Creatives() {
  const primaries = cases.filter((c) => c.primary);
  const artemis = getCase('artemis-hiring') ?? primaries[0];
  const reeka = getCase('reeka') ?? primaries[1];
  const oruko = getCase('oruko-mi') ?? primaries[2];
  const vital = getCase('vitalgreens');

  return (
    <section className="container-x mt-20 sm:mt-24">
      <div className="mb-8">
        <p className="eyebrow">Creatives showcase</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Ads, emails, pages, dashboards.
        </h2>
        <p className="mt-3 max-w-[560px] text-muted">
          A slice of the artifacts I ship in a typical engagement. Mockups are
          modeled on real funnels — names and metrics anonymised where needed.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
        >
          <AdCreativeMock
            angle="problem"
            hook={artemis.creatives[0].hook}
            headline={artemis.creatives[0].headline}
            cta={artemis.creatives[0].cta}
            brand={artemis.brand.toUpperCase()}
            image={artemis.realScreenshots?.[0]}
            theme={artemis.theme}
            bg={artemis.theme.bg}
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, delay: 0.05 }}
        >
          <AdCreativeMock
            angle="social-proof"
            hook={reeka.creatives[1].hook}
            headline={reeka.creatives[1].headline}
            cta={reeka.creatives[1].cta}
            brand={reeka.brand.toUpperCase()}
            image={reeka.realScreenshots?.[1] ?? reeka.realScreenshots?.[0]}
            theme={reeka.theme}
            bg={reeka.theme.bg}
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <AdCreativeMock
            angle="curiosity"
            hook={oruko.creatives[2]?.hook ?? oruko.creatives[0].hook}
            headline={oruko.creatives[2]?.headline ?? oruko.creatives[0].headline}
            cta={oruko.creatives[2]?.cta ?? oruko.creatives[0].cta}
            brand={oruko.brand.toUpperCase()}
            image={oruko.realScreenshots?.[2] ?? oruko.realScreenshots?.[0]}
            theme={oruko.theme}
            bg={oruko.theme.bg}
          />
        </motion.div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
        >
          <EmailMock
            from={`Nurudeen at ${artemis.brand}`}
            subject={artemis.emails[0].subject}
            preheader={artemis.emails[0].preheader}
            body={artemis.emails[0].body}
            cta={artemis.emails[0].cta}
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, delay: 0.05 }}
        >
          <EmailMock
            from={`Nurudeen at ${reeka.brand}`}
            subject={reeka.emails[0].subject}
            preheader={reeka.emails[0].preheader}
            body={reeka.emails[0].body}
            cta={reeka.emails[0].cta}
          />
        </motion.div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-5">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="md:col-span-3"
        >
          <MockBrowser url="app.posthog.com/dashboards">
            <DashboardMock title={`${artemis.brand} · Funnel performance`} />
          </MockBrowser>
        </motion.div>
        {vital && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="md:col-span-2"
          >
            <MockBrowser url="vitalgreens.co/checkout">
              <CheckoutMock brand={vital.brand} />
            </MockBrowser>
          </motion.div>
        )}
      </div>
    </section>
  );
}
