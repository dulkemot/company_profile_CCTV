import {useState} from 'react';
import {ArrowUpRight, Check} from 'lucide-react';
import {SERVICES, buildWhatsAppUrl} from '../data/siteData';
import {SmartImage} from './SmartImage';

const SHORT_LABELS = ['CCTV', 'Jaringan & Wi-Fi', 'Akses Kontrol', 'Maintenance IT'];

export function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const service = SERVICES[activeIndex];

  return (
    <section
      id="layanan"
      className="bg-[#F5F6F8] text-[#0B0F14] border-b border-[#E2E6EC] py-20 sm:py-26"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-[0.8125rem] font-semibold text-[#2563EB] mb-2.5">
              Layanan & Kapabilitas
            </p>
            <h2
              className="font-display font-bold text-[#0B0F14] tracking-[-0.03em] leading-[1.06]"
              style={{fontSize: 'clamp(1.9rem, 3.4vw, 2.85rem)'}}
            >
              Satu tim teknis terpadu untuk keamanan dan IT modern.
            </h2>
          </div>

          {/* Interactive segmented switcher */}
          <div
            role="tablist"
            aria-label="Pilih bidang layanan"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#E7EBF1] rounded-xl self-start lg:self-auto"
          >
            {SERVICES.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.index}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`px-3.5 py-2 text-[0.8125rem] font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#0B0F14] shadow-sm'
                      : 'text-[#526071] hover:text-[#0B0F14]'
                  }`}
                >
                  {SHORT_LABELS[idx] ?? item.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Modern interactive spotlight workspace */}
        <div
          key={service.index}
          className="modern-reveal mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white border border-[#E2E6EC] rounded-2xl p-4 sm:p-5 items-stretch"
        >
          <div className="lg:col-span-7 overflow-hidden rounded-xl bg-[#0E1218] aspect-[16/10] lg:aspect-auto lg:min-h-[430px]">
            <SmartImage
              src={service.image}
              alt={service.imageAlt}
              className="w-full h-full object-cover"
              containerClassName="w-full h-full min-h-[260px]"
            />
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between p-2 sm:p-5">
            <div>
              <p className="font-mono text-[0.75rem] font-medium text-[#2563EB] tabular-nums">
                {service.index} / 04
              </p>
              <h3 className="mt-2 font-display font-bold text-[1.65rem] sm:text-[1.95rem] tracking-[-0.025em] text-[#0B0F14] leading-tight">
                {service.title}
              </h3>
              <p className="mt-3 text-[0.9375rem] leading-[1.65] text-[#424C5B]">
                {service.summary}
              </p>

              <ul className="mt-6 pt-5 border-t border-[#E6EBF1] space-y-3">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[0.875rem] text-[#1E293B] leading-snug"
                  >
                    <Check
                      className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5"
                      strokeWidth={2.25}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-5 border-t border-[#E6EBF1] flex flex-wrap items-center gap-3">
              <a
                href={buildWhatsAppUrl(
                  `Halo Brait CCTV, saya ingin konsultasi mengenai layanan "${service.title}" di Kota Bandar Lampung.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-[0.875rem] font-semibold text-white bg-[#0B0F14] hover:bg-[#2563EB] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>Konsultasi layanan</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#kalkulator"
                className="px-3 py-2 text-[0.875rem] font-semibold text-[#424C5B] hover:text-[#2563EB] transition-colors whitespace-nowrap shrink-0"
              >
                Simulasi biaya
              </a>
            </div>
          </div>
        </div>

        {/* Clean 4-column quick index bar beneath stage */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {SERVICES.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.index}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`text-left px-4 py-4 rounded-xl border transition-all cursor-pointer ${
                  active
                    ? 'bg-[#0B0F14] text-white border-[#0B0F14]'
                    : 'bg-white text-[#0B0F14] border-[#E2E6EC] hover:border-[#B6C2D1]'
                }`}
              >
                <span
                  className={`block font-mono text-[0.75rem] tabular-nums ${
                    active ? 'text-[#60A5FA]' : 'text-[#647082]'
                  }`}
                >
                  {item.index}
                </span>
                <span className="mt-1 block font-display font-semibold text-[0.9375rem] leading-snug">
                  {item.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
