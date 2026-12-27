import Shell from '@/components/Shell';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import CertsSection from '@/components/CertsSection';
import Services from '@/components/Services';
import PricingTeaser from '@/components/PricingTeaser';
import Play from '@/components/Play';
import Contact from '@/components/Contact';
import Closer from '@/components/Closer';
import { structuredData } from '@/lib/structuredData';
import type { Lang } from '@/lib/i18n';

const lang: Lang = 'ar';

export default function Home() {
  return (
    <Shell lang={lang}>
      <Hero lang={lang} />
      <main>
        <About lang={lang} />
        <Skills lang={lang} />
        <Projects lang={lang} />
        <CertsSection lang={lang} />
        <Services lang={lang} />
        <PricingTeaser lang={lang} />
        <Play lang={lang} />
        <Contact lang={lang} />
      </main>
      <Closer lang={lang} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData('ar')) }}
      />
    </Shell>
  );
}
