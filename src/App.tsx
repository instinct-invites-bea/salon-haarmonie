import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ContactSection } from './components/ContactSection';
import { DirectionsSection } from './components/DirectionsSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LegalModal, type LegalDocType } from './components/LegalModal';
import { ServicesSection } from './components/ServicesSection';
import { loadSiteContent, type SiteContent } from './data/siteContent';

export default function App() {
  const [siteContent] = useState<SiteContent>(() => loadSiteContent());
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocType>(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF7F2] text-[#241F1C]">
        <div
          role="note"
          className="bg-[#7E5C2E] px-4 py-2 text-center text-xs font-medium tracking-wide text-white"
        >
          Inoffizielle Design-Vorschau – keine Website des Salons. Preise,
          Zeiten und Bilder sind Beispiele.
        </div>
        <Header />

        <main>
          <HeroSection hero={siteContent.hero} />
          <ServicesSection
            services={siteContent.services}
            phone={siteContent.contact.phone}
          />
          <GallerySection items={siteContent.gallery} />
          <DirectionsSection directions={siteContent.directions} />
          <ContactSection contact={siteContent.contact} />
        </main>

        <Footer
          onOpenLegal={(doc) => setActiveLegalDoc(doc)}
        />

        <LegalModal
          activeDoc={activeLegalDoc}
          onClose={() => setActiveLegalDoc(null)}
        />
      </div>
    </MotionConfig>
  );
}
