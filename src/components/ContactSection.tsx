import {type FormEvent, useState} from 'react';
import {ArrowUpRight, Check, Copy} from 'lucide-react';
import {COMPANY, buildWhatsAppUrl} from '../data/siteData';

const SERVICE_CHOICES = [
  'Instalasi CCTV Baru',
  'Upgrade / Perbaikan CCTV Lama',
  'Jaringan LAN & Wi-Fi Kantor',
  'Akses Kontrol & Absensi',
  'Pengadaan Perangkat & Maintenance IT',
] as const;

interface FormErrors {
  name?: string;
  phone?: string;
  location?: string;
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [service, setService] = useState<string>(SERVICE_CHOICES[0]);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};

    if (name.trim().length < 2) {
      nextErrors.name = 'Masukkan nama Anda atau nama usaha.';
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 9 || digitsOnly.length > 15) {
      nextErrors.phone = 'Masukkan nomor WhatsApp aktif yang valid (contoh: 081234567890).';
    }
    if (location.trim().length < 3) {
      nextErrors.location = 'Tuliskan area atau kecamatan di Bandar Lampung / sekitarnya.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const summary = [
      'Halo Brait CCTV, saya ingin menjadwalkan konsultasi / survei:',
      `- Nama: ${name.trim()}`,
      `- No. WhatsApp: ${phone.trim()}`,
      `- Lokasi: ${location.trim()}`,
      `- Kebutuhan: ${service}`,
      notes.trim() ? `- Catatan tambahan: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    setSubmittedMessage(summary);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const directWaUrl = buildWhatsAppUrl(
    'Halo Brait CCTV, saya ingin bertanya tentang layanan pemasangan CCTV atau IT di Kota Bandar Lampung.'
  );

  return (
    <section
      id="kontak"
      className="bg-[#090B0E] text-[#F5F7FA] border-b border-white/10 py-20 sm:py-26"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-5">
          <p className="text-[0.8125rem] font-semibold text-[#60A5FA] mb-2.5">
            Kontak & Jadwal Survei
          </p>
          <h2
            className="font-display font-bold text-white tracking-[-0.03em] leading-[1.06]"
            style={{fontSize: 'clamp(1.9rem, 3.2vw, 2.75rem)'}}
          >
            Siap membantu pengamanan lokasi Anda di Bandar Lampung.
          </h2>
          <p className="mt-4 text-[0.9375rem] leading-[1.65] text-[#9FB0C4]">
            Isi ringkasan singkat di samping atau langsung hubungi WhatsApp kami untuk mengatur kunjungan survei gratis.
          </p>

          <dl className="mt-8 pt-7 border-t border-white/10 space-y-5 text-[0.9375rem]">
            <div>
              <dt className="text-[0.75rem] font-medium text-[#8B98AA]">Alamat Operasional</dt>
              <dd className="mt-1 font-display font-semibold text-[1.0625rem] text-white leading-snug">
                Brait CCTV & Computer
              </dd>
              <dd className="mt-1 text-[0.875rem] text-[#CBD5E1] leading-relaxed">
                {COMPANY.address}
              </dd>
              <dd className="mt-1 text-[0.8125rem] text-[#9FB0C4]">
                Area layanan: {COMPANY.serviceArea}
              </dd>
              <a
                href={COMPANY.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-[0.8125rem] font-semibold text-[#60A5FA] hover:text-white transition-colors"
              >
                <span>Buka titik Brait CCTV di Google Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div>
              <dt className="text-[0.75rem] font-medium text-[#8B98AA]">WhatsApp & Telepon</dt>
              <dd className="mt-1">
                <a
                  href={directWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[1.25rem] font-medium text-white hover:text-[#60A5FA] tabular-nums transition-colors"
                >
                  {COMPANY.phoneDisplay}
                </a>
              </dd>
              <dd className="mt-0.5 text-[0.8125rem] text-[#8B98AA]">{COMPANY.responseNote}</dd>
            </div>

            <div>
              <dt className="text-[0.75rem] font-medium text-[#8B98AA]">Jam Operasional</dt>
              <dd className="mt-1 font-medium text-white">{COMPANY.hours}</dd>
              <dd className="mt-0.5 text-[0.8125rem] text-[#8B98AA]">
                Jadwal pemasangan hari Minggu tersedia berdasarkan perjanjian.
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-7 bg-[#11151B] border border-white/10 rounded-2xl p-6 sm:p-8">
          {submittedMessage ? (
            <div className="modern-reveal">
              <div className="flex items-center gap-2.5 text-[#60A5FA] font-semibold text-[0.9375rem]">
                <Check className="w-5 h-5" aria-hidden="true" />
                <span>Ringkasan permintaan Anda siap dikirim</span>
              </div>
              <p className="mt-2 text-[0.875rem] text-[#B8C4D4] leading-relaxed">
                Klik tombol di bawah untuk langsung membuka WhatsApp Brait CCTV dengan pesan terisi otomatis.
              </p>

              <pre className="mt-5 p-4 bg-[#090B0E] border border-white/10 rounded-xl text-[0.8125rem] font-mono text-white whitespace-pre-wrap leading-relaxed">
                {submittedMessage}
              </pre>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={buildWhatsAppUrl(submittedMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-[0.875rem] font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl transition-colors"
                >
                  <span>Buka WhatsApp {COMPANY.phoneDisplay}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 px-4 py-3 text-[0.875rem] font-medium text-white bg-white/8 hover:bg-white/14 border border-white/15 rounded-xl transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#60A5FA]" aria-hidden="true" />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Salin pesan</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setSubmittedMessage(null)}
                  className="px-3 py-2 text-[0.8125rem] font-medium text-[#9FB0C4] hover:text-white cursor-pointer"
                >
                  Ubah data
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[0.8125rem] font-semibold text-[#E2E8F0] mb-1.5"
                  >
                    Nama / Nama Usaha
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Hendra / Toko Maju Jaya"
                    className="w-full px-4 py-3 text-[0.875rem] text-white placeholder:text-[#64748B] bg-[#090B0E] border border-white/15 rounded-xl focus:border-[#3B82F6] focus:outline-none transition-colors"
                    aria-invalid={Boolean(errors.name)}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-[0.75rem] text-[#FCA5A5] font-medium">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-[0.8125rem] font-semibold text-[#E2E8F0] mb-1.5"
                  >
                    Nomor WhatsApp
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    inputMode="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="08xx-xxxx-xxxx"
                    className="w-full px-4 py-3 text-[0.875rem] text-white placeholder:text-[#64748B] font-mono tabular-nums bg-[#090B0E] border border-white/15 rounded-xl focus:border-[#3B82F6] focus:outline-none transition-colors"
                    aria-invalid={Boolean(errors.phone)}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-[0.75rem] text-[#FCA5A5] font-medium">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-location"
                    className="block text-[0.8125rem] font-semibold text-[#E2E8F0] mb-1.5"
                  >
                    Lokasi / Kecamatan
                  </label>
                  <input
                    id="contact-location"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Contoh: Way Halim, Bandar Lampung"
                    className="w-full px-4 py-3 text-[0.875rem] text-white placeholder:text-[#64748B] bg-[#090B0E] border border-white/15 rounded-xl focus:border-[#3B82F6] focus:outline-none transition-colors"
                    aria-invalid={Boolean(errors.location)}
                  />
                  {errors.location && (
                    <p className="mt-1.5 text-[0.75rem] text-[#FCA5A5] font-medium">
                      {errors.location}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-[0.8125rem] font-semibold text-[#E2E8F0] mb-1.5"
                  >
                    Layanan yang Dibutuhkan
                  </label>
                  <select
                    id="contact-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-4 py-3 text-[0.875rem] text-white bg-[#090B0E] border border-white/15 rounded-xl focus:border-[#3B82F6] focus:outline-none transition-colors"
                  >
                    {SERVICE_CHOICES.map((choice) => (
                      <option key={choice} value={choice} className="bg-[#090B0E] text-white">
                        {choice}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-notes"
                  className="block text-[0.8125rem] font-semibold text-[#E2E8F0] mb-1.5"
                >
                  Gambaran Kebutuhan (Opsional)
                </label>
                <textarea
                  id="contact-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Misal: Ruko 2 lantai butuh 6 kamera warna malam + perapian Wi-Fi lantai atas."
                  className="w-full px-4 py-3 text-[0.875rem] text-white placeholder:text-[#64748B] bg-[#090B0E] border border-white/15 rounded-xl focus:border-[#3B82F6] focus:outline-none resize-y transition-colors"
                />
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <p className="text-[0.75rem] text-[#8B98AA]">
                  Konsultasi awal & survei area Bandar Lampung gratis.
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-[0.875rem] font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Siapkan pesan survei</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
