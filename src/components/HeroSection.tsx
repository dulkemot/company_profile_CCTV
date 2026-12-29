import {useEffect, useRef, useState} from 'react';
import {ArrowUpRight, ArrowDown, Pause, Play} from 'lucide-react';
import {
  COMPANY,
  HERO_METRICS,
  HERO_VIDEO,
  IMAGES,
  PARTNER_BRANDS,
  buildWhatsAppUrl,
} from '../data/siteData';
import {SmartImage} from './SmartImage';

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || videoError) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      video.pause();
      setIsPlaying(false);
      return;
    }

    video.play().catch(() => {
      setIsPlaying(false);
    });
  }, [videoError]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video || videoError) return;

    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const waHref = buildWhatsAppUrl(
    'Halo Brait CCTV, saya ingin konsultasi dan menjadwalkan survei pemasangan CCTV atau jaringan IT di Bandar Lampung.'
  );

  return (
    <section id="beranda" className="bg-[#090B0E] text-[#F5F7FA]">
      <div className="relative min-h-[84vh] sm:min-h-[90vh] flex flex-col justify-end overflow-hidden bg-[#090B0E]">
        <div className="absolute inset-0">
          {videoError ? (
            <SmartImage
              src={IMAGES.heroFacade}
              alt="Fasad gedung modern dengan kamera bullet IP CCTV terpasang rapi saat senja"
              loading="eager"
              className="w-full h-full object-cover object-center"
              containerClassName="w-full h-full"
            />
          ) : (
            <video
              ref={videoRef}
              src={HERO_VIDEO}
              poster={IMAGES.heroFacade}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              onError={() => setVideoError(true)}
              aria-label="Video latar pemasangan CCTV, jaringan server, kontrol akses, dan pengawasan malam Brait CCTV"
              className="w-full h-full object-cover object-center"
            />
          )}

          {/* Crisp neutral dark scrim keeping headline contrast razor-sharp */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#090B0E] via-[#090B0E]/60 to-[#090B0E]/30"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#090B0E]/88 via-[#090B0E]/42 to-transparent"
          />
        </div>

        <div className="relative z-10 max-w-[1320px] w-full mx-auto px-5 sm:px-8 pt-28 pb-10 sm:pb-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl">
              <p className="text-[0.875rem] font-medium text-[#93C5FD] mb-4">
                {COMPANY.city} <span aria-hidden="true" className="mx-2 text-white/40">·</span> Penjualan & Instalasi IT dan CCTV
              </p>
              <h1
                className="font-display font-bold text-white tracking-[-0.035em] leading-[1.01]"
                style={{fontSize: 'clamp(2.5rem, 5.2vw, 4.75rem)'}}
              >
                Sistem CCTV dan jaringan IT yang presisi, rapi, dan siap diandalkan.
              </h1>
              <p className="mt-5 text-[1rem] sm:text-[1.0625rem] leading-[1.65] text-[#D8E0EB] max-w-[54ch]">
                Perancangan sudut pandang tanpa titik buta, penjualan unit bergaransi resmi, penarikan kabel terstruktur, serta perawatan rutin untuk rumah, ruko, kantor, dan gudang di Lampung.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-[0.875rem] font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <span>Konsultasi via WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="#kalkulator"
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-[0.875rem] font-semibold text-white bg-white/10 hover:bg-white/16 border border-white/20 rounded-lg backdrop-blur-sm transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Hitung estimasi</span>
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {!videoError && (
              <button
                type="button"
                onClick={togglePlayback}
                aria-label={isPlaying ? 'Jeda video latar' : 'Putar video latar'}
                className="self-start lg:self-end inline-flex items-center gap-2 px-4 py-2.5 text-[0.8125rem] font-medium text-white bg-[#090B0E]/65 hover:bg-[#090B0E]/90 border border-white/20 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 backdrop-blur-md"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5 text-[#60A5FA]" aria-hidden="true" />
                    <span>Jeda video</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 text-[#60A5FA]" aria-hidden="true" />
                    <span>Putar video</span>
                  </>
                )}
              </button>
            )}
          </div>

          {/* Modern clean bottom proof bar */}
          <div className="mt-12 sm:mt-14 pt-7 border-t border-white/15 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
            {HERO_METRICS.map((metric) => (
              <div key={metric.label} className="min-w-0">
                <p className="font-display font-bold text-[1.95rem] sm:text-[2.25rem] tracking-[-0.03em] text-white tabular-nums leading-none">
                  {metric.value}
                </p>
                <p className="mt-2 text-[0.875rem] font-semibold text-[#E5EBF3] leading-snug">
                  {metric.label}
                </p>
                <p className="mt-0.5 text-[0.75rem] text-[#9FB0C4] leading-snug">
                  {metric.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Minimalist hardware partner bar */}
      <div className="bg-[#0C0F14] border-t border-b border-white/10">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <p className="text-[0.75rem] font-medium text-[#8B98AA] whitespace-nowrap shrink-0">
            Perangkat & ekosistem resmi
          </p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
            {PARTNER_BRANDS.map((brand) => (
              <span
                key={brand}
                className="font-display text-[0.9375rem] font-semibold tracking-[-0.01em] text-[#CBD5E1]/85 whitespace-nowrap"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
