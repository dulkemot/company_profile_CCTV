import {useEffect, useState} from 'react';
import {ArrowUpRight, X} from 'lucide-react';
import {
  PORTFOLIO,
  type PortfolioCategory,
  type PortfolioProject,
  buildWhatsAppUrl,
} from '../data/siteData';
import {SmartImage} from './SmartImage';

const FILTER_TABS: {id: PortfolioCategory; label: string}[] = [
  {id: 'semua', label: 'Semua'},
  {id: 'cctv', label: 'CCTV'},
  {id: 'jaringan', label: 'Jaringan IT'},
  {id: 'akses', label: 'Kontrol Akses'},
];

export function PortfolioSection() {
  const [filter, setFilter] = useState<PortfolioCategory>('semua');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const projects =
    filter === 'semua'
      ? PORTFOLIO
      : PORTFOLIO.filter((project) => project.category === filter);

  const featured = filter === 'semua' ? projects[0] : null;
  const rest = filter === 'semua' ? projects.slice(1) : projects;

  return (
    <section
      id="portofolio"
      className="bg-[#090B0E] text-[#F5F7FA] border-b border-white/10 py-20 sm:py-26"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div className="max-w-2xl">
            <p className="text-[0.8125rem] font-semibold text-[#60A5FA] mb-2.5">
              Portofolio Pemasangan
            </p>
            <h2
              className="font-display font-bold text-white tracking-[-0.03em] leading-[1.06]"
              style={{fontSize: 'clamp(1.9rem, 3.4vw, 2.85rem)'}}
            >
              Proyek yang terpasang rapi di Bandar Lampung.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter portofolio proyek"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#161D26] border border-white/10 rounded-xl self-start lg:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`px-3.5 py-2 text-[0.8125rem] font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-[#0B0F14]'
                      : 'text-[#A6B4C6] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Modern wide featured card */}
        {featured && (
          <article className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#11151B] border border-white/10 rounded-2xl p-4 sm:p-5 items-stretch group">
            <div className="lg:col-span-7 overflow-hidden rounded-xl bg-[#171D26] aspect-[16/10] lg:aspect-auto">
              <SmartImage
                src={featured.image}
                alt={featured.imageAlt}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                containerClassName="w-full h-full min-h-[260px]"
              />
            </div>
            <div className="lg:col-span-5 flex flex-col justify-between p-2 sm:p-4">
              <div>
                <p className="text-[0.75rem] font-medium text-[#93C5FD]">
                  {featured.categoryLabel}
                  <span aria-hidden="true" className="mx-1.5 opacity-60">·</span>
                  {featured.location}
                  <span aria-hidden="true" className="mx-1.5 opacity-60">·</span>
                  <span className="tabular-nums">{featured.year}</span>
                </p>
                <h3 className="mt-2.5 font-display font-bold text-[1.7rem] sm:text-[2rem] tracking-[-0.025em] text-white leading-tight">
                  {featured.title}
                </h3>
                <p className="mt-3 text-[0.9375rem] leading-[1.65] text-[#B8C4D4]">
                  {featured.outcome}
                </p>
                <p className="mt-4 font-mono text-[0.75rem] text-[#8B98AA]">
                  {featured.scopeShort}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setSelectedProject(featured)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-[0.875rem] font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl transition-colors cursor-pointer"
                >
                  <span>Lihat detail proyek</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        )}

        {/* Balanced grid */}
        <div
          className={`mt-6 grid grid-cols-1 gap-5 ${
            filter === 'semua' ? 'md:grid-cols-3' : 'md:grid-cols-2'
          }`}
        >
          {rest.map((project) => (
            <article
              key={project.id}
              className="group bg-[#11151B] border border-white/10 hover:border-[#3B82F6]/50 rounded-2xl overflow-hidden flex flex-col justify-between transition-colors duration-200"
            >
              <div>
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#171D26]">
                  <SmartImage
                    src={project.image}
                    alt={project.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    containerClassName="w-full h-full"
                  />
                </div>
                <div className="p-6">
                  <p className="text-[0.75rem] font-medium text-[#93C5FD]">
                    {project.categoryLabel}
                    <span aria-hidden="true" className="mx-1.5 opacity-60">·</span>
                    <span className="tabular-nums">{project.year}</span>
                  </p>
                  <h3 className="mt-1.5 font-display font-bold text-[1.2rem] tracking-[-0.02em] text-white leading-snug">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-[0.875rem] text-[#9FB0C4]">{project.location}</p>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-white/10 flex items-center justify-between gap-3">
                <span className="font-mono text-[0.7rem] text-[#8B98AA] truncate">
                  {project.scopeShort}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1 text-[0.8125rem] font-semibold text-[#60A5FA] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Detail</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-[#06080B]/88 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="modern-reveal bg-[#11151B] border border-white/15 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl my-auto text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full bg-[#171D26]">
              <SmartImage
                src={selectedProject.image}
                alt={selectedProject.imageAlt}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Tutup detail proyek"
                className="absolute top-4 right-4 inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#090B0E]/80 hover:bg-[#090B0E] text-white border border-white/20 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-[0.75rem] font-medium text-[#93C5FD]">
                {selectedProject.categoryLabel} · {selectedProject.location} ·{' '}
                <span className="tabular-nums">{selectedProject.year}</span>
              </p>
              <h3 className="mt-1.5 font-display font-bold text-[1.5rem] tracking-[-0.02em] text-white leading-tight">
                {selectedProject.title}
              </h3>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5 text-[0.875rem] leading-[1.65]">
                <div>
                  <h4 className="font-semibold text-white mb-1">Kondisi awal</h4>
                  <p className="text-[#B8C4D4]">{selectedProject.challenge}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Pendekatan teknis</h4>
                  <p className="text-[#B8C4D4]">{selectedProject.solution}</p>
                </div>
              </div>

              <div className="mt-5 pt-5 border-t border-white/10">
                <h4 className="text-[0.875rem] font-semibold text-white mb-2">
                  Hasil & perangkat terpasang
                </h4>
                <p className="text-[0.875rem] text-[#D8E0EB] leading-[1.65] mb-3">
                  {selectedProject.outcome}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedProject.specs.map((spec) => (
                    <li key={spec} className="text-[0.8125rem] text-[#9FB0C4] font-mono">
                      · {spec}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2 text-[0.875rem] font-medium text-[#A6B4C6] hover:text-white cursor-pointer"
                >
                  Kembali
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `Halo Brait CCTV, saya melihat portofolio "${selectedProject.title}" di website dan ingin konsultasi kebutuhan serupa untuk lokasi saya.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-[0.875rem] font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl transition-colors"
                >
                  <span>Diskusikan proyek serupa</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
