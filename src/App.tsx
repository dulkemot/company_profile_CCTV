import {useEffect, useState} from 'react';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {ServicesSection} from './components/ServicesSection';
import {ShowreelSection} from './components/ShowreelSection';
import {PackagesSection} from './components/PackagesSection';
import {CalculatorSection} from './components/CalculatorSection';
import {PortfolioSection} from './components/PortfolioSection';
import {AboutFaqSection} from './components/AboutFaqSection';
import {ContactSection} from './components/ContactSection';
import {LocationMapSection} from './components/LocationMapSection';
import {Footer} from './components/Footer';

export default function App() {
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#090B0E] text-[#F5F7FA]">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ServicesSection />
        <ShowreelSection />
        <PackagesSection />
        <CalculatorSection />
        <PortfolioSection />
        <AboutFaqSection />
        <ContactSection />
        <LocationMapSection />
      </main>
      <Footer />
    </div>
  );
}
