import {useEffect, useState} from 'react';
import {Play, Pause, ChevronLeft, ChevronRight, Maximize2, X} from 'lucide-react';
import {REEL_CHAPTERS} from '../data/siteData';
import {SmartImage} from './SmartImage';

export function ShowreelSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [fullscreenOpen, setFullscreenOpen] = useState(false);

  const chapter = REEL_CHAPTERS[activeIndex];
  const durationMs = chapter.durationSec * 1000;

  useEffect(() => {
    if (!isPlaying) return;
    const tickMs = 100;
    const timer = window.setInterval(() => {
      setElapsedMs((prev) => {
        if (prev + tickMs >= durationMs) {
          setActiveIndex((idx) => (idx + 1) % REEL_CHAPTERS.length);
          return 0;
        }
        return prev + tickMs;
      });
    }, tickMs);
    return () => window.clearInterval(timer);
  }, [isPlaying, durationMs, activeIndex]);

  useEffect(() => {
    if (!fullscreenOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFullscreenOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [fullscreenOpen]);

  const goToChapter = (index: number) => {
    setActiveIndex(index);
    setElapsedMs(0);
  };

  const handlePrev = () => {
    goToChapter((activeIndex - 1 + REEL_CHAPTERS.length) % REEL_CHAPTERS.length);
  };

  const handleNext = () => {
    goToChapter((activeIndex + 1) % REEL_CHAPTERS.length);
  };

  const progressPct = Math.min(100, (elapsedMs / durationMs) * 100);

  return (
    <section
      id="dokumentasi"
      className="bg-[#090B0E] text-[#F5F7FA] border-b border-white/10 py-20 sm:py-26"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div className="max-w-2xl">
            <p className="text-[0.8125rem] font-semibold text-[#60A5FA] mb-2.5">
              Video Dokumentasi & Demo Lapangan
            </p>
            <h2
              className="font-display font-bold text-white tracking-[-0.03em] leading-[1.06]"
              style={{fontSize: 'clamp(1.9rem, 3.4vw, 2.85rem)'}}
            >
              Standar pemasangan dari pagi hingga pengawasan malam.
            </h2>
          </div>
          <p className="text-[0.9375rem] leading-[1.6] text-[#9FB0C4] max-w-[38ch]">
            Pilih babak di samping untuk meninjau contoh penempatan kamera eksterior, kerapian rack server, dan hasil tangkapan malam hari.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8">
            <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-[#11151B] border border-white/10">
              <div
                key={chapter.id}
                className={`w-full h-full ${
                  activeIndex % 2 === 0 ? 'reel-motion-a' : 'reel-motion-b'
                } ${!isPlaying ? 'reel-paused' : ''}`}
              >
                <SmartImage
                  src={chapter.image}
                  alt={chapter.imageAlt}
                  className="w-full h-full object-cover"
                  containerClassName="w-full h-full"
                />
              </div>

              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#090B0E]/92 via-[#090B0E]/45 to-transparent"
              />

              <button
                type="button"
                onClick={() => setFullscreenOpen(true)}
                aria-label="Perbesar cuplikan dokumentasi"
                className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#090B0E]/70 hover:bg-[#090B0E] text-white border border-white/15 backdrop-blur-md transition-colors cursor-pointer"
              >
                <Maximize2 className="w-4 h-4" aria-hidden="true" />
              </button>

              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                <div className="flex flex-wrap items-end justify-between gap-4 mb-3.5">
                  <div className="max-w-xl">
                    <p className="text-[0.75rem] font-medium text-[#BFDBFE]">
                      {chapter.location}{' '}
                      <span aria-hidden="true" className="mx-1.5 opacity-60">·</span>
                      <span className="font-mono text-[#E2E8F0]">{chapter.specs}</span>
                    </p>
                    <h3 className="mt-1 font-display font-semibold text-[1.15rem] sm:text-[1.35rem] text-white leading-snug">
                      {chapter.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Babak sebelumnya"
                      className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsPlaying((p) => !p)}
                      aria-label={isPlaying ? 'Jeda tayangan' : 'Putar tayangan'}
                      className="inline-flex items-center gap-1.5 px-3.5 h-9 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[0.8125rem] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {isPlaying ? (
                        <>
                          <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Jeda</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Putar</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Babak berikutnya"
                      className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div
                  className="grid grid-cols-4 gap-2"
                  role="tablist"
                  aria-label="Progres babak dokumentasi"
                >
                  {REEL_CHAPTERS.map((item, idx) => {
                    const widthPct =
                      idx < activeIndex ? 100 : idx === activeIndex ? progressPct : 0;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={idx === activeIndex}
                        aria-label={`Putar babak ${item.title}`}
                        onClick={() => goToChapter(idx)}
                        className="h-2 py-0.5 flex items-center cursor-pointer"
                      >
                        <span className="w-full h-[3px] bg-white/20 rounded-full overflow-hidden">
                          <span
                            className="block h-full bg-[#3B82F6] transition-[width] duration-100 ease-linear"
                            style={{width: `${widthPct}%`}}
                          />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-2.5">
            {REEL_CHAPTERS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goToChapter(idx)}
                  className={`flex-1 text-left p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-center ${
                    isActive
                      ? 'bg-[#141B26] border-[#3B82F6]/60'
                      : 'bg-[#0F131A] border-white/10 hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[0.75rem] ${
                        isActive ? 'text-[#60A5FA]' : 'text-[#8B98AA]'
                      }`}
                    >
                      {item.label}
                    </span>
                    <span className="font-mono text-[0.7rem] text-[#8B98AA] tabular-nums">
                      {item.durationSec}s
                    </span>
                  </div>
                  <span className="mt-1 font-display font-semibold text-[1rem] text-white leading-snug">
                    {item.title}
                  </span>
                  {isActive && (
                    <span className="mt-1.5 text-[0.8125rem] leading-relaxed text-[#B8C4D4]">
                      {item.description}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {fullscreenOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#06080B]/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={chapter.title}
          onClick={() => setFullscreenOpen(false)}
        >
          <div className="relative w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between gap-4 mb-3">
              <div className="min-w-0">
                <p className="text-[0.8125rem] text-[#93C5FD] truncate">
                  {chapter.location} · {chapter.specs}
                </p>
                <h3 className="font-display font-bold text-[1.2rem] text-white truncate">
                  {chapter.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setFullscreenOpen(false)}
                aria-label="Tutup tampilan penuh"
                className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-[16/9] w-full rounded-2xl overflow-hidden bg-[#11151B] border border-white/10">
              <SmartImage
                src={chapter.image}
                alt={chapter.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
