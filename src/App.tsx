import { useEffect, useState } from 'react';
import { TopNav } from './components/TopNav';
import { InteractiveCockpitHero } from './components/InteractiveCockpitHero';
import { FeaturesShowcase } from './components/FeaturesShowcase';
import { VideoDemoSection } from './components/VideoDemoSection';
import { InteractiveGallery } from './components/InteractiveGallery';
import { PricingAndFaq } from './components/PricingAndFaq';
import { SafetyDisclaimer } from './components/SafetyDisclaimer';
import { Footer } from './components/Footer';
import { LicenseModal } from './components/LicenseModal';

export default function App() {
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowStickyBar(window.scrollY > 520);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#05070A] text-white flex flex-col">
      <TopNav onOpenCheckout={() => setCheckoutOpen(true)} />

      <main className="flex-1">
        <InteractiveCockpitHero onOpenCheckout={() => setCheckoutOpen(true)} />
        <FeaturesShowcase />
        <VideoDemoSection onOpenCheckout={() => setCheckoutOpen(true)} />
        <InteractiveGallery />
        <PricingAndFaq onOpenCheckout={() => setCheckoutOpen(true)} />
        <SafetyDisclaimer />
      </main>

      <Footer
        showStickyBar={showStickyBar}
        onOpenCheckout={() => setCheckoutOpen(true)}
      />

      <LicenseModal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
      />
    </div>
  );
}
