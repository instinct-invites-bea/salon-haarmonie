import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AdminModal } from './components/AdminModal';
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
  const [siteContent, setSiteContent] = useState<SiteContent>(() =>
    loadSiteContent()
  );
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocType>(null);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF7F2] text-[#241F1C]">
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
          onOpenAdmin={() => setIsAdminOpen(true)}
        />

        <LegalModal
          activeDoc={activeLegalDoc}
          onClose={() => setActiveLegalDoc(null)}
        />

        <AdminModal
          isOpen={isAdminOpen}
          content={siteContent}
          onContentChange={setSiteContent}
          onClose={() => setIsAdminOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
