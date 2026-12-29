import {useState} from 'react';
import {Plus, Minus} from 'lucide-react';
import {FAQS} from '../data/siteData';

const PRINCIPLES = [
  {
    index: '01',
    title: 'Jalur kabel rapi dan berlabel',
    detail:
      'Setiap kabel ditarik terstruktur, dilindungi pipa conduit saat terpapar cuaca, serta diberi label port supaya mudah dilacak di masa mendatang.',
  },
  {
    index: '02',
    title: 'Perangkat resmi sesuai kebutuhan',
    detail:
      'Kami merekomendasikan sudut lensa, kapasitas HDD, dan seri kamera yang sepadan dengan kondisi bangunan Anda—tanpa menjual unit berlebihan.',
  },
  {
    index: '03',
    title: 'Dukungan purna jual cepat di lokasi',
    detail:
      'Berbasis di Kota Bandar Lampung sehingga jadwal pengecekan, klaim garansi resmi, atau penambahan titik baru bisa ditangani langsung.',
  },
];

export function AboutFaqSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="tentang"
      className="bg-[#F5F6F8] text-[#0B0F14] border-b border-[#E2E6EC] py-20 sm:py-26"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
        <div className="lg:col-span-5">
          <p className="text-[0.8125rem] font-semibold text-[#2563EB] mb-2.5">
            Standar Kerja Brait CCTV
          </p>
          <h2
            className="font-display font-bold text-[#0B0F14] tracking-[-0.03em] leading-[1.08]"
            style={{fontSize: 'clamp(1.85rem, 3vw, 2.5rem)'}}
          >
            Fondasi teknis yang rapi membuat sistem awet bertahun-tahun.
          </h2>
          <p className="mt-4 text-[0.9375rem] leading-[1.65] text-[#424C5B]">
            Mayoritas gangguan CCTV mati atau Wi-Fi putus berawal dari kabel kualitas rendah, konektor oksidasi, dan pemasangan tergesa. Kami menuntaskan detail tersebut sejak hari pertama.
          </p>

          <div className="mt-8 space-y-3">
            {PRINCIPLES.map((item) => (
              <div
                key={item.index}
                className="bg-white border border-[#E2E6EC] rounded-xl p-5"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[0.75rem] font-medium text-[#2563EB] tabular-nums">
                    {item.index}
                  </span>
                  <h3 className="font-display font-semibold text-[1.05rem] text-[#0B0F14]">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-1.5 pl-7 text-[0.875rem] leading-[1.6] text-[#526071]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="text-[0.8125rem] font-semibold text-[#647082] mb-2.5">
            Pertanyaan Umum
          </p>
          <h2
            className="font-display font-bold text-[#0B0F14] tracking-[-0.03em] leading-[1.08]"
            style={{fontSize: 'clamp(1.65rem, 2.6vw, 2.15rem)'}}
          >
            Hal yang sering ditanyakan sebelum survei.
          </h2>

          <div className="mt-7 space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={faq.question}
                  className={`border rounded-xl transition-colors ${
                    isOpen
                      ? 'bg-white border-[#CBD5E1]'
                      : 'bg-white/75 border-[#E2E6EC] hover:border-[#CBD5E1]'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="w-full px-5 py-4.5 flex items-start justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-display font-semibold text-[1rem] text-[#0B0F14] leading-snug">
                      {faq.question}
                    </span>
                    <span className="shrink-0 mt-0.5 text-[#2563EB]">
                      {isOpen ? (
                        <Minus className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Plus className="w-4 h-4" aria-hidden="true" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pr-10 text-[0.9375rem] leading-[1.65] text-[#424C5B]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
