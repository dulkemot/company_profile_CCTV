import {ArrowUp} from 'lucide-react';
import {COMPANY, buildWhatsAppUrl} from '../data/siteData';

export function Footer() {
  const waHref = buildWhatsAppUrl('Halo Brait CCTV, saya ingin konsultasi layanan.');

  return (
    <footer className="bg-[#06080B] text-[#9FB0C4]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          <div className="md:col-span-5">
            <a
              href="#beranda"
              className="font-display text-[1.45rem] font-bold tracking-[-0.03em] text-white"
            >
              {COMPANY.name}
            </a>
            <p className="mt-3 text-[0.875rem] leading-[1.65] text-[#8B98AA] max-w-[38ch]">
              Penjualan dan jasa instalasi CCTV, jaringan kabel & Wi-Fi, kontrol akses, serta pemeliharaan IT di {COMPANY.city}.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-[0.8125rem] font-semibold text-white mb-3">Navigasi</p>
            <ul className="space-y-2 text-[0.875rem]">
              <li><a href="#layanan" className="text-[#8B98AA] hover:text-white transition-colors">Layanan</a></li>
              <li><a href="#dokumentasi" className="text-[#8B98AA] hover:text-white transition-colors">Video Dokumentasi</a></li>
              <li><a href="#paket" className="text-[#8B98AA] hover:text-white transition-colors">Katalog Paket</a></li>
              <li><a href="#kalkulator" className="text-[#8B98AA] hover:text-white transition-colors">Kalkulator Estimasi</a></li>
              <li><a href="#portofolio" className="text-[#8B98AA] hover:text-white transition-colors">Portofolio</a></li>
              <li><a href="#lokasi" className="text-[#8B98AA] hover:text-white transition-colors">Peta Lokasi</a></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-[0.8125rem] font-semibold text-white mb-3">Kontak Langsung</p>
            <p className="text-[0.875rem] text-[#E2E8F0] font-medium leading-relaxed">
              {COMPANY.address}
            </p>
            <p className="mt-1.5">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[0.9375rem] text-[#60A5FA] hover:text-white tabular-nums transition-colors"
              >
                WhatsApp: {COMPANY.phoneDisplay}
              </a>
            </p>
            <p className="mt-1.5 text-[0.8125rem] text-[#8B98AA]">{COMPANY.hours}</p>
          </div>
        </div>

        <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-[0.8125rem] text-[#7D8B9E]">
          <p>© {new Date().getFullYear()} {COMPANY.name}. Hak cipta dilindungi.</p>
          <a
            href="#beranda"
            className="inline-flex items-center gap-1.5 text-[#9FB0C4] hover:text-white transition-colors"
          >
            <span>Kembali ke atas</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
