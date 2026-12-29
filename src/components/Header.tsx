import {useEffect, useState} from 'react';
import {Menu, X} from 'lucide-react';
import {COMPANY, buildWhatsAppUrl} from '../data/siteData';

const NAV_LINKS = [
  {label: 'Layanan', href: '#layanan'},
  {label: 'Dokumentasi', href: '#dokumentasi'},
  {label: 'Paket', href: '#paket'},
  {label: 'Kalkulator', href: '#kalkulator'},
  {label: 'Portofolio', href: '#portofolio'},
] as const;

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const waHref = buildWhatsAppUrl(
    'Halo Brait CCTV, saya ingin konsultasi pengadaan atau instalasi CCTV & IT di Bandar Lampung.'
  );

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 h-16 transition-all duration-300 ${
        scrolled
          ? 'bg-[#090B0E]/82 backdrop-blur-xl border-b border-white/10'
          : 'bg-gradient-to-b from-[#090B0E]/70 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1320px] mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Single clean wordmark */}
        <a
          href="#beranda"
          className="font-display text-[1.1875rem] font-bold tracking-[-0.03em] text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 rounded-sm"
        >
          {COMPANY.name}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[0.875rem] font-medium text-[#CBD5E1] hover:text-white transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#3B82F6] focus-visible:outline-2 focus-visible:outline-offset-4 rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action (+ mobile menu button) */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-[0.8125rem] font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            Konsultasi WA
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-white hover:bg-white/10 rounded-lg transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Precision scroll progress hairline */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-[2px] bg-[#3B82F6] transition-[width] duration-150 ease-out"
        style={{width: `${scrollProgress}%`}}
      />

      {mobileOpen && (
        <div className="md:hidden bg-[#0E1218]/98 backdrop-blur-xl border-b border-white/10 px-5 pt-3 pb-6 shadow-2xl">
          <nav aria-label="Navigasi seluler" className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3.5 text-[0.9375rem] font-medium text-[#E5E7EB] border-b border-white/10 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#kontak"
              onClick={() => setMobileOpen(false)}
              className="py-3.5 text-[0.9375rem] font-medium text-[#E5E7EB] border-b border-white/10 hover:text-white transition-colors"
            >
              Kontak & Survei
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center justify-center px-5 py-3 text-[0.875rem] font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors"
            >
              Chat WhatsApp {COMPANY.phoneDisplay}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
