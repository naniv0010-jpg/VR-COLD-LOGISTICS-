import { useCallback, useState } from 'react';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { QuoteSection } from './components/QuoteSection';
import {
  IndustriesSection,
  ProcessSection,
  ServicesSection,
  WhyChooseSection,
} from './components/Sections';

export default function App() {
  const [prefilledDetails, setPrefilledDetails] = useState('');

  const handleSelectIndustry = useCallback((presetNote: string) => {
    setPrefilledDetails(presetNote);
    const quoteEl = document.getElementById('quote');
    if (quoteEl) {
      quoteEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handlePrefillConsumed = useCallback(() => {
    setPrefilledDetails('');
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main>
        <Hero />
        <ServicesSection />
        <WhyChooseSection />
        <IndustriesSection onSelectIndustry={handleSelectIndustry} />
        <ProcessSection />
        <QuoteSection
          prefilledDetails={prefilledDetails}
          onPrefillConsumed={handlePrefillConsumed}
        />
      </main>
      <Footer />
    </div>
  );
}
