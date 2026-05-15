import Hero from '../sections/Hero';
import Results from '../sections/Results';
import SelectedWork from '../sections/SelectedWork';
import Creatives from '../sections/Creatives';
import ProcessSection from '../sections/Process';
import Tools from '../sections/Tools';
import Testimonials from '../sections/Testimonials';
import AuditCTA from '../sections/AuditCTA';
import FAQ from '../sections/FAQ';
import Contact from '../sections/Contact';

export default function Home() {
  return (
    <>
      <Hero />
      <Results />
      <SelectedWork />
      <Creatives />
      <ProcessSection />
      <Tools />
      <Testimonials />
      <AuditCTA />
      <FAQ />
      <Contact />
    </>
  );
}
