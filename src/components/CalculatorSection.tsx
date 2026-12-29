import {useMemo, useState} from 'react';
import {ArrowUpRight, Check, Copy} from 'lucide-react';
import {buildWhatsAppUrl} from '../data/siteData';

type PropertyType = 'rumah' | 'ruko' | 'kantor' | 'gudang';
type ResolutionTier = 'hd2' | 'color4' | 'audio5' | 'ip4k';
type RetentionDays = 14 | 30 | 60;

const PROPERTY_OPTIONS: {id: PropertyType; label: string; cableFactor: number}[] = [
  {id: 'rumah', label: 'Rumah', cableFactor: 14},
  {id: 'ruko', label: 'Ruko / Toko', cableFactor: 18},
  {id: 'kantor', label: 'Kantor', cableFactor: 20},
  {id: 'gudang', label: 'Gudang', cableFactor: 28},
];

const RESOLUTION_OPTIONS: {
  id: ResolutionTier;
  label: string;
  desc: string;
  unitPrice: number;
  installPerPoint: number;
  gbPerDayPerCam: number;
  recorderType: string;
}[] = [
  {
    id: 'hd2',
    label: '2 MP HD',
    desc: 'Ekonomis untuk interior & teras',
    unitPrice: 360000,
    installPerPoint: 200000,
    gbPerDayPerCam: 16,
    recorderType: 'DVR Analog HD',
  },
  {
    id: 'color4',
    label: '4 MP ColorVu',
    desc: 'Tetap berwarna penuh di malam hari',
    unitPrice: 620000,
    installPerPoint: 225000,
    gbPerDayPerCam: 28,
    recorderType: 'DVR ColorVu Series',
  },
  {
    id: 'audio5',
    label: '5 MP + Audio',
    desc: 'Detail tajam dilengkapi mikrofon',
    unitPrice: 740000,
    installPerPoint: 235000,
    gbPerDayPerCam: 35,
    recorderType: 'DVR 5 MP Audio',
  },
  {
    id: 'ip4k',
    label: 'IP 4K PoE',
    desc: 'Jaringan kabel LAN skala bisnis',
    unitPrice: 1180000,
    installPerPoint: 285000,
    gbPerDayPerCam: 50,
    recorderType: 'NVR + Switch PoE',
  },
];

const RETENTION_OPTIONS: RetentionDays[] = [14, 30, 60];

function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function CalculatorSection() {
  const [propertyType, setPropertyType] = useState<PropertyType>('ruko');
  const [cameraCount, setCameraCount] = useState(8);
  const [resolution, setResolution] = useState<ResolutionTier>('color4');
  const [retention, setRetention] = useState<RetentionDays>(30);
  const [includeConduit, setIncludeConduit] = useState(true);
  const [includeUpsRack, setIncludeUpsRack] = useState(false);
  const [copied, setCopied] = useState(false);

  const estimate = useMemo(() => {
    const prop = PROPERTY_OPTIONS.find((p) => p.id === propertyType)!;
    const res = RESOLUTION_OPTIONS.find((r) => r.id === resolution)!;

    const channelCount = cameraCount <= 4 ? 4 : cameraCount <= 8 ? 8 : 16;
    const recorderBase =
      resolution === 'ip4k'
        ? channelCount === 4
          ? 1650000
          : channelCount === 8
            ? 2450000
            : 3650000
        : channelCount === 4
          ? 850000
          : channelCount === 8
            ? 1450000
            : 2350000;

    const poeSwitchCost =
      resolution === 'ip4k' ? (channelCount <= 8 ? 1150000 : 2100000) : 0;

    const totalGb = cameraCount * res.gbPerDayPerCam * retention;
    let hddLabel = '1 TB Surveillance';
    let hddCost = 880000;
    if (totalGb <= 520) {
      hddLabel = '500 GB Surveillance';
      hddCost = 520000;
    } else if (totalGb <= 1050) {
      hddLabel = '1 TB Surveillance';
      hddCost = 880000;
    } else if (totalGb <= 2100) {
      hddLabel = '2 TB Surveillance';
      hddCost = 1280000;
    } else if (totalGb <= 4200) {
      hddLabel = '4 TB Surveillance';
      hddCost = 1980000;
    } else if (totalGb <= 6300) {
      hddLabel = '6 TB Surveillance';
      hddCost = 2850000;
    } else {
      hddLabel = '8 TB Surveillance';
      hddCost = 3650000;
    }

    const estimatedCableMeters = cameraCount * prop.cableFactor;
    const cableUnitRate = resolution === 'ip4k' ? 7500 : 6000;
    const conduitCost = includeConduit ? estimatedCableMeters * 9500 : 0;
    const upsRackCost = includeUpsRack ? 1350000 : 0;

    const cameraAndInstall = cameraCount * (res.unitPrice + res.installPerPoint);
    const accessories = cameraCount * 75000 + 280000;
    const cableCost = estimatedCableMeters * cableUnitRate;

    const rawTotal =
      cameraAndInstall +
      recorderBase +
      poeSwitchCost +
      hddCost +
      cableCost +
      accessories +
      conduitCost +
      upsRackCost;

    const roundedLow = Math.floor(rawTotal / 100000) * 100000;
    const roundedHigh = Math.ceil((rawTotal * 1.12) / 100000) * 100000;

    return {
      propLabel: prop.label,
      resLabel: res.label,
      channelCount,
      recorderLabel: `${res.recorderType} ${channelCount} Ch`,
      hddLabel,
      estimatedCableMeters,
      roundedLow,
      roundedHigh,
    };
  }, [propertyType, cameraCount, resolution, retention, includeConduit, includeUpsRack]);

  const waMessage = [
    'Halo Brait CCTV, saya menghitung estimasi awal melalui website:',
    `- Tipe properti: ${estimate.propLabel}`,
    `- Jumlah kamera: ${cameraCount} titik`,
    `- Resolusi: ${estimate.resLabel}`,
    `- Durasi rekaman: ${retention} hari (${estimate.hddLabel})`,
    `- Perkiraan kabel: ± ${estimate.estimatedCableMeters} meter`,
    `- Pipa conduit: ${includeConduit ? 'Ya' : 'Tidak'}`,
    `- Mini rack & UPS: ${includeUpsRack ? 'Ya' : 'Tidak'}`,
    `- Estimasi anggaran: ${formatRupiah(estimate.roundedLow)} – ${formatRupiah(estimate.roundedHigh)}`,
    'Mohon info jadwal survei dan penawaran resminya di Bandar Lampung.',
  ].join('\n');

  const handleCopyEstimate = async () => {
    try {
      await navigator.clipboard.writeText(waMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="kalkulator"
      className="bg-[#F5F6F8] text-[#0B0F14] border-b border-[#E2E6EC] py-20 sm:py-26"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl pb-8 border-b border-[#E2E6EC]">
          <p className="text-[0.8125rem] font-semibold text-[#2563EB] mb-2.5">
            Konfigurator Biaya Interaktif
          </p>
          <h2
            className="font-display font-bold text-[#0B0F14] tracking-[-0.03em] leading-[1.06]"
            style={{fontSize: 'clamp(1.9rem, 3.4vw, 2.85rem)'}}
          >
            Hitung perkiraan titik kamera dan anggaran secara instan.
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Controls card */}
          <div className="lg:col-span-7 bg-white border border-[#E2E6EC] rounded-2xl p-6 sm:p-8 space-y-7">
            <div>
              <label className="block text-[0.875rem] font-semibold text-[#0B0F14] mb-3">
                Tipe lokasi
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {PROPERTY_OPTIONS.map((opt) => {
                  const active = propertyType === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPropertyType(opt.id)}
                      className={`px-3 py-2.5 text-[0.8125rem] font-semibold rounded-xl border transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#0B0F14] text-white border-[#0B0F14]'
                          : 'bg-[#F5F6F8] text-[#424C5B] border-[#E2E6EC] hover:border-[#94A3B8]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="flex items-baseline justify-between mb-3">
                <label
                  htmlFor="camera-range"
                  className="text-[0.875rem] font-semibold text-[#0B0F14]"
                >
                  Jumlah titik kamera
                </label>
                <span className="font-mono text-[1rem] font-medium text-[#2563EB] tabular-nums">
                  {cameraCount} / 16 channel
                </span>
              </div>
              <input
                id="camera-range"
                type="range"
                min={2}
                max={16}
                step={2}
                value={cameraCount}
                onChange={(e) => setCameraCount(Number(e.target.value))}
                className="brait-range"
              />

              {/* Clean 16-channel visual capacity strip */}
              <div className="mt-4 grid grid-cols-8 sm:grid-cols-16 gap-1.5" aria-hidden="true">
                {Array.from({length: 16}, (_, idx) => {
                  const active = idx < cameraCount;
                  const reserved = !active && idx < estimate.channelCount;
                  return (
                    <div
                      key={idx}
                      className={`h-2.5 rounded-sm transition-colors duration-200 ${
                        active
                          ? 'bg-[#2563EB]'
                          : reserved
                            ? 'bg-[#BFDBFE]'
                            : 'bg-[#E7EBF1]'
                      }`}
                    />
                  );
                })}
              </div>
              <p className="mt-2 text-[0.75rem] text-[#647082]">
                Biru tua: titik aktif · Biru muda: sisa slot kosong pada {estimate.recorderLabel}
              </p>
            </div>

            <div>
              <label className="block text-[0.875rem] font-semibold text-[#0B0F14] mb-3">
                Resolusi & seri kamera
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {RESOLUTION_OPTIONS.map((opt) => {
                  const active = resolution === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setResolution(opt.id)}
                      className={`text-left px-4 py-3 rounded-xl border transition-all cursor-pointer ${
                        active
                          ? 'bg-[#EFF6FF] border-[#2563EB] text-[#0B0F14]'
                          : 'bg-[#F5F6F8] border-[#E2E6EC] text-[#424C5B] hover:border-[#94A3B8]'
                      }`}
                    >
                      <span className="block font-display font-semibold text-[0.95rem] text-[#0B0F14]">
                        {opt.label}
                      </span>
                      <span className="block text-[0.75rem] text-[#526071] mt-0.5">
                        {opt.desc}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-1">
              <div>
                <label className="block text-[0.875rem] font-semibold text-[#0B0F14] mb-3">
                  Durasi simpan rekaman
                </label>
                <div className="inline-flex p-1 bg-[#E7EBF1] rounded-xl w-full">
                  {RETENTION_OPTIONS.map((days) => {
                    const active = retention === days;
                    return (
                      <button
                        key={days}
                        type="button"
                        onClick={() => setRetention(days)}
                        className={`flex-1 py-2 text-[0.8125rem] font-semibold rounded-lg transition-colors cursor-pointer tabular-nums ${
                          active
                            ? 'bg-white text-[#0B0F14] shadow-xs'
                            : 'text-[#526071] hover:text-[#0B0F14]'
                        }`}
                      >
                        {days} hari
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="block text-[0.875rem] font-semibold text-[#0B0F14] mb-3">
                  Opsi tambahan
                </span>
                <div className="space-y-2.5">
                  <label className="flex items-center gap-2.5 text-[0.875rem] text-[#1E293B] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeConduit}
                      onChange={(e) => setIncludeConduit(e.target.checked)}
                      className="w-4 h-4 accent-[#2563EB] rounded cursor-pointer"
                    />
                    <span>Pipa pelindung kabel (conduit)</span>
                  </label>
                  <label className="flex items-center gap-2.5 text-[0.875rem] text-[#1E293B] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeUpsRack}
                      onChange={(e) => setIncludeUpsRack(e.target.checked)}
                      className="w-4 h-4 accent-[#2563EB] rounded cursor-pointer"
                    />
                    <span>Mini wallmount rack & UPS backup</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Modern dark quotation summary card */}
          <div className="lg:col-span-5 bg-[#090B0E] text-white rounded-2xl p-6 sm:p-8 border border-[#090B0E] lg:sticky lg:top-24">
            <p className="text-[0.8125rem] font-medium text-[#93C5FD]">
              Estimasi anggaran terima beres
            </p>
            <p className="mt-2 font-display font-bold text-[1.95rem] sm:text-[2.25rem] tracking-[-0.03em] text-white tabular-nums leading-[1.1]">
              {formatRupiah(estimate.roundedLow)}
            </p>
            <p className="mt-1 text-[0.9375rem] text-[#9FB0C4] tabular-nums">
              s/d {formatRupiah(estimate.roundedHigh)}
            </p>

            <dl className="mt-6 pt-6 border-t border-white/12 space-y-3.5 text-[0.875rem]">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-[#9FB0C4]">Rekomendasi perekam</dt>
                <dd className="font-semibold text-white text-right">{estimate.recorderLabel}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-[#9FB0C4]">Kapasitas harddisk</dt>
                <dd className="font-semibold text-white text-right tabular-nums">
                  {estimate.hddLabel}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-[#9FB0C4]">Perkiraan jalur kabel</dt>
                <dd className="font-semibold text-white text-right tabular-nums">
                  ± {estimate.estimatedCableMeters} meter
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-[#9FB0C4]">Biaya survei lokasi</dt>
                <dd className="font-semibold text-[#93C5FD] text-right">
                  Gratis · Bandar Lampung
                </dd>
              </div>
            </dl>

            <div className="mt-7 flex flex-col gap-2.5">
              <a
                href={buildWhatsAppUrl(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-[0.875rem] font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl transition-colors"
              >
                <span>Kirim estimasi ke WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={handleCopyEstimate}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-[0.8125rem] font-medium text-[#CBD5E1] hover:text-white bg-white/8 hover:bg-white/14 rounded-xl transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#60A5FA]" aria-hidden="true" />
                    <span>Rincian tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>Salin ringkasan estimasi</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
