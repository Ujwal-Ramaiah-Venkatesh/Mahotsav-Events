import { useEffect, useState } from 'react';
import { SplashLoader } from './components/SplashLoader';
import { Navbar, NavSectionId } from './components/Navbar';
import { Hero } from './components/Hero';
import { ExperienceFinder } from './components/ExperienceFinder';
import { CelebrationsGrid } from './components/CelebrationsGrid';
import { SignatureShowcase } from './components/SignatureShowcase';
import { EventReelsSection } from './components/EventReelsSection';
import { AboutProcessSection } from './components/AboutProcessSection';
import { ExperienceCatalog } from './components/ExperienceCatalog';
import { WeddingAccordion } from './components/WeddingAccordion';
import { PackagesSection } from './components/PackagesSection';
import { ServicesSection } from './components/ServicesSection';
import { RealMomentsGallery } from './components/RealMomentsGallery';
import { BrochuresSection } from './components/BrochuresSection';
import { TestimonialsBookingSection } from './components/TestimonialsBookingSection';
import { BookingModal, BookingPreset } from './components/BookingModal';
import { Footer } from './components/Footer';
import { MobileBottomNav } from './components/MobileBottomNav';
import { DesktopConcierge } from './components/DesktopConcierge';

const TRACKED_SECTIONS: NavSectionId[] = ['home', 'services', 'gallery', 'brochures', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingPreset, setBookingPreset] = useState<BookingPreset | null>(null);

  const openBooking = (preset?: BookingPreset) => {
    setBookingPreset(preset ?? null);
    setBookingOpen(true);
  };

  useEffect(() => {
    const handleScroll = () => {
      const offset = (window.innerWidth >= 768 ? 76 : 64) + 120;
      let current: NavSectionId = 'home';

      for (const id of TRACKED_SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= offset) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip bg-canvas text-ink">
      <SplashLoader />
      <Navbar activeSection={activeSection} onOpenBooking={(p) => openBooking(p)} />

      <main>
        <Hero onOpenBooking={(p) => openBooking(p)} />
        <ExperienceFinder onLaunchBooking={(preset) => openBooking(preset)} />
        <CelebrationsGrid
          onSelectCelebration={(eventType) => openBooking({ eventType })}
        />
        <SignatureShowcase
          onBookSetup={(setupTitle, eventType) =>
            openBooking({ eventType, referenceNote: setupTitle })
          }
        />
        <EventReelsSection
          onBookSimilar={(reelTitle, eventType) =>
            openBooking({ eventType, referenceNote: `Motion Reel: ${reelTitle}` })
          }
        />
        <AboutProcessSection />
        <ExperienceCatalog />
        <WeddingAccordion />
        <PackagesSection
          onSelectPackage={(pkgName, eventType) =>
            openBooking({ eventType, referenceNote: pkgName })
          }
        />
        <ServicesSection
          onSelectService={(eventType) => openBooking({ eventType })}
        />
        <RealMomentsGallery />
        <BrochuresSection />
        <TestimonialsBookingSection />
      </main>

      <Footer />
      <MobileBottomNav activeSection={activeSection} />
      <DesktopConcierge />

      <BookingModal
        isOpen={bookingOpen}
        preset={bookingPreset}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}
