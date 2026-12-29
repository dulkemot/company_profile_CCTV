import {useState} from 'react';
import {ArrowUpRight, Check, LayoutGrid, Table2} from 'lucide-react';
import {PACKAGES, type PackageCategory, buildWhatsAppUrl} from '../data/siteData';

const TABS: {id: PackageCategory; label: string}[] = [
  {id: 'semua', label: 'Semua'},
  {id: 'cctv', label: 'CCTV'},
  {id: 'jaringan', label: 'Jaringan & IT'},
  {id: 'akses', label: 'Kontrol Akses'},
];

export function PackagesSection() {
  const [activeCategory, setActiveCategory] = useState<PackageCategory>('semua');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  const filtered =
    activeCategory === 'semua'
      ? PACKAGES
      : PACKAGES.filter((pkg) => pkg.category === activeCategory);

  return (
    <section
      id="paket"
      className="bg-[#0D1117] text-[#F5F7FA] border-b border-white/10 py-20 sm:py-26"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div className="max-w-2xl">
            <p className="text-[0.8125rem] font-semibold text-[#60A5FA] mb-2.5">
              Katalog Paket Siap Pasang
            </p>
            <h2
              className="font-display font-bold text-white tracking-[-0.03em] leading-[1.06]"
              style={{fontSize: 'clamp(1.9rem, 3.4vw, 2.85rem)'}}
            >
              Harga transparan, mudah dibandingkan.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Category filter */}
            <div
              role="tablist"
              aria-label="Filter kategori paket"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#161D26] border border-white/10 rounded-xl"
            >
              {TABS.map((tab) => {
                const isActive = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(tab.id)}
                    className={`px-3.5 py-2 text-[0.8125rem] font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-white text-[#0B0F14]'
                        : 'text-[#A6B4C6] hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Grid vs Comparison Matrix toggle */}
            <div
              role="group"
              aria-label="Mode tampilan paket"
              className="inline-flex items-center gap-1 p-1 bg-[#161D26] border border-white/10 rounded-xl"
            >
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-pressed={viewMode === 'grid'}
                aria-label="Tampilan kartu"
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-[0.8125rem] font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  viewMode === 'grid'
                    ? 'bg-[#2563EB] text-white'
                    : 'text-[#A6B4C6] hover:text-white'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Kartu</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                aria-pressed={viewMode === 'table'}
                aria-label="Tampilan perbandingan"
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-[0.8125rem] font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  viewMode === 'table'
                    ? 'bg-[#2563EB] text-white'
                    : 'text-[#A6B4C6] hover:text-white'
                }`}
              >
                <Table2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Bandingkan</span>
              </button>
            </div>
          </div>
        </div>

        {viewMode === 'grid' ? (
          <div className="modern-reveal mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((pkg) => {
              const waHref = buildWhatsAppUrl(
                `Halo Brait CCTV, saya tertarik dengan "${pkg.name}" (${pkg.priceDisplay}). Boleh minta detail stok dan jadwal survei?`
              );
              return (
                <article
                  key={pkg.id}
                  className={`flex flex-col justify-between p-6 sm:p-7 rounded-2xl border transition-colors duration-200 ${
                    pkg.featured
                      ? 'bg-[#141E2E] border-[#3B82F6]/65'
                      : 'bg-[#12171F] border-white/10 hover:border-white/25'
                  }`}
                >
                  <div>
                    <p
                      className={`text-[0.75rem] font-medium ${
                        pkg.featured ? 'text-[#93C5FD]' : 'text-[#8B98AA]'
                      }`}
                    >
                      {pkg.categoryLabel}
                      {pkg.featured && (
                        <>
                          <span aria-hidden="true" className="mx-1.5 opacity-60">·</span>
                          <span>Paling diminati</span>
                        </>
                      )}
                    </p>
                    <h3 className="mt-2 font-display font-bold text-[1.35rem] tracking-[-0.02em] text-white leading-snug">
                      {pkg.name}
                    </h3>
                    <p className="mt-1.5 text-[0.875rem] leading-snug text-[#9FB0C4]">
                      {pkg.bestFor}
                    </p>

                    <div
                      className={`mt-5 pt-5 border-t ${
                        pkg.featured ? 'border-[#3B82F6]/30' : 'border-white/10'
                      }`}
                    >
                      <p className="font-display font-bold text-[1.85rem] tracking-[-0.025em] text-white tabular-nums leading-none">
                        {pkg.priceDisplay}
                      </p>
                      <p className="mt-1.5 text-[0.75rem] text-[#8B98AA]">{pkg.priceNote}</p>
                    </div>

                    <ul className="mt-5 space-y-2.5">
                      {pkg.specs.map((spec) => (
                        <li
                          key={spec}
                          className="text-[0.875rem] leading-snug text-[#D8E0EB] flex items-start gap-2.5"
                        >
                          <Check
                            className="w-4 h-4 shrink-0 mt-0.5 text-[#3B82F6]"
                            strokeWidth={2.25}
                            aria-hidden="true"
                          />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-7 inline-flex items-center justify-center gap-2 px-4 py-3 text-[0.875rem] font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 ${
                      pkg.featured
                        ? 'bg-[#2563EB] text-white hover:bg-[#1D4ED8]'
                        : 'bg-white/8 text-white border border-white/15 hover:bg-white hover:text-[#0B0F14]'
                    }`}
                  >
                    <span>Pilih paket ini</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="modern-reveal mt-8 overflow-x-auto border border-white/10 rounded-2xl bg-[#11151B]">
            <table className="w-full text-left border-collapse min-w-[720px]">
              <thead>
                <tr className="border-b border-white/10 text-[0.75rem] font-medium text-[#9FB0C4]">
                  <th className="py-4 px-6">Nama Paket</th>
                  <th className="py-4 px-4">Kategori</th>
                  <th className="py-4 px-4">Cocok Untuk</th>
                  <th className="py-4 px-4">Spesifikasi Utama</th>
                  <th className="py-4 px-4 text-right">Estimasi</th>
                  <th className="py-4 px-6 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/8 text-[0.875rem]">
                {filtered.map((pkg) => (
                  <tr
                    key={pkg.id}
                    className={`transition-colors hover:bg-white/[0.03] ${
                      pkg.featured ? 'bg-[#162133]/70' : ''
                    }`}
                  >
                    <td className="py-5 px-6 font-display font-semibold text-white">
                      {pkg.name}
                    </td>
                    <td className="py-5 px-4 text-[#9FB0C4] whitespace-nowrap">
                      {pkg.categoryLabel}
                    </td>
                    <td className="py-5 px-4 text-[#CBD5E1] max-w-[210px]">{pkg.bestFor}</td>
                    <td className="py-5 px-4 text-[#CBD5E1] max-w-[260px] text-[0.8125rem] leading-relaxed">
                      {pkg.specs[0]} · {pkg.specs[1]}
                    </td>
                    <td className="py-5 px-4 text-right font-mono font-medium text-white tabular-nums whitespace-nowrap">
                      {pkg.priceDisplay}
                    </td>
                    <td className="py-5 px-6 text-right whitespace-nowrap">
                      <a
                        href={buildWhatsAppUrl(
                          `Halo Brait CCTV, saya ingin menanyakan detail "${pkg.name}" (${pkg.priceDisplay}).`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[0.8125rem] font-semibold text-[#60A5FA] hover:text-white transition-colors"
                      >
                        <span>Tanya</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <p className="mt-6 text-[0.8125rem] text-[#8B98AA] leading-relaxed max-w-3xl">
          Harga di atas adalah estimasi awal dan dapat berubah mengikuti pilihan merek (Hikvision, Dahua, HiLook, Ruijie, MikroTik), panjang kabel aktual, serta kebutuhan pipa pelindung di lokasi.
        </p>
      </div>
    </section>
  );
}
