export const COMPANY = {
  name: 'Brait CCTV',
  tagline: 'Penjualan dan Jasa Instalasi IT & CCTV',
  city: 'Kota Bandar Lampung, Lampung',
  address:
    'Perumahan Puri Saujana 1, Jl. Annur Blok C3, Sukabumi Indah, Kec. Sukabumi, Kota Bandar Lampung, Lampung 35134',
  serviceArea: 'Bandar Lampung, Metro, Pringsewu, Natar, dan Lampung Selatan',
  phoneDisplay: '0878-9996-9488',
  phoneRaw: '087899969488',
  waNumber: '6287899969488',
  hours: 'Senin – Sabtu · 08.30 – 17.30 WIB',
  responseNote: 'Konsultasi teknis dan jadwal survei via WhatsApp',
  mapsUrl: 'https://share.google/4GoOfP4xqjPSpxil9',
} as const;

export const IMAGES = {
  heroFacade: '/src/assets/images/hero_cctv_showroom_1798431837094.jpg',
  technicianInstall: '/src/assets/images/technician_cctv_install_1798431838678.jpg',
  serverRack: '/src/assets/images/server_rack_networking_1798431838826.jpg',
  cameraLineup: '/src/assets/images/cctv_camera_lineup_1798431837399.jpg',
  warehouseNight: '/src/assets/images/portfolio_warehouse_night_1798431839180.jpg',
  officeAccess: '/src/assets/images/portfolio_office_access_1798431840397.jpg',
} as const;

export const HERO_VIDEO = '/src/assets/videos/brait_hero_reel.mp4';

export const PARTNER_BRANDS: string[] = [
  'Hikvision',
  'Dahua Technology',
  'HiLook',
  'Ruijie Reyee',
  'MikroTik',
  'Ubiquiti',
  'WD Purple',
  'ZKTeco',
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${COMPANY.waNumber}?text=${encodeURIComponent(message)}`;
}

export interface ProofMetric {
  value: string;
  label: string;
  detail: string;
}

export const HERO_METRICS: ProofMetric[] = [
  {
    value: '450+',
    label: 'Titik kamera terpasang',
    detail: 'Rumah, ruko, kantor & gudang',
  },
  {
    value: '24 Jam',
    label: 'Akses pantau dari ponsel',
    detail: 'Konfigurasi iOS, Android & PC',
  },
  {
    value: '1–3 Thn',
    label: 'Garansi unit & pekerjaan',
    detail: 'Claim dibantu langsung oleh tim',
  },
  {
    value: 'Gratis',
    label: 'Survei area Bandar Lampung',
    detail: 'Surveyor bawa sampel sudut lensa',
  },
];

export interface ServiceItem {
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
  image: string;
  imageAlt: string;
  span: 'wide' | 'narrow';
}

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    title: 'Penjualan & Instalasi CCTV',
    summary:
      'Perencanaan sudut pandang bebas titik buta, penarikan kabel tersembunyi dengan pipa conduit rapi, hingga pengaturan aplikasi pantau di ponsel dan layar monitor.',
    deliverables: [
      'Kamera indoor dome, outdoor bullet, PTZ, dan ColorVu malam',
      'Unit analog HD (2–5 MP) maupun IP Camera PoE (4–8 MP)',
      'Setting rekaman deteksi gerak, notifikasi, dan penyimpanan lokal',
    ],
    image: IMAGES.cameraLineup,
    imageAlt: 'Unit kamera bullet IP, dome turret, dan perekam NVR di atas beton bersih',
    span: 'wide',
  },
  {
    index: '02',
    title: 'Infrastruktur Jaringan & Wi-Fi',
    summary:
      'Penataan kabel LAN Cat6, instalasi rack server, switch PoE, access point kantor bertingkat, serta penarikan fiber optik antar gedung atau gudang.',
    deliverables: [
      'Crimping, pelabelan jalur, dan manajemen rack rapi',
      'Pengaturan router MikroTik, VLAN CCTV, dan pembagian bandwidth',
      'Perluasan sinyal Wi-Fi stabil untuk ruko, kafe, dan sekolah',
    ],
    image: IMAGES.serverRack,
    imageAlt: 'Lemari rack server jaringan dengan kabel Cat6 biru dan abu-abu tertata rapi',
    span: 'narrow',
  },
  {
    index: '03',
    title: 'Akses Kontrol & Absensi',
    summary:
      'Sistem keamanan pintu kaca dan kayu menggunakan sidik jari, kartu RFID, atau pengenalan wajah untuk membatasi akses ruang kerja dan ruang server.',
    deliverables: [
      'Kunci elektromagnetik, dropbolt, dan tombol keluar darurat',
      'Mesin absensi karyawan terintegrasi rekap Excel harian',
      'Cadangan daya mini UPS agar pintu tetap aman saat listrik padam',
    ],
    image: IMAGES.officeAccess,
    imageAlt: 'Terminal akses kontrol biometrik hitam terpasang rapi di pintu kaca lobi kantor',
    span: 'narrow',
  },
  {
    index: '04',
    title: 'Pengadaan Hardware & Maintenance IT',
    summary:
      'Penyediaan komputer kerja, monitor, UPS, harddisk surveillance khusus, serta kontrak kunjungan rutin untuk perbaikan perangkat dan pengecekan rekaman.',
    deliverables: [
      'Pembersihan lensa berkala dan pengecekan kondisi harddisk NVR',
      'Perbaikan kabel putus, konektor oksidasi, dan adaptor bermasalah',
      'Perawatan PC kantor, printer jaringan, dan backup data lokal',
    ],
    image: IMAGES.technicianInstall,
    imageAlt: 'Teknisi Brait CCTV sedang menyetel posisi kamera dome IP di plafon kantor modern',
    span: 'wide',
  },
];

export interface ReelChapter {
  id: string;
  label: string;
  title: string;
  description: string;
  location: string;
  durationSec: number;
  image: string;
  imageAlt: string;
  specs: string;
}

export const REEL_CHAPTERS: ReelChapter[] = [
  {
    id: 'facade',
    label: '01 · Perimeter',
    title: 'Pengawasan eksterior gedung dan area parkir',
    description:
      'Penempatan kamera bullet outdoor tahan cuaca di bawah kanopi beton menjaga sudut tangkap tetap lebar, terlindung dari hujan, dan tetap estetik mengikuti garis bangunan.',
    location: 'Enggal, Bandar Lampung',
    durationSec: 7,
    image: IMAGES.heroFacade,
    imageAlt: 'Fasad gedung modern dengan kamera bullet outdoor di bawah soffit beton saat senja',
    specs: 'IP Bullet 4 MP · PoE · IP67 · Sudut 102°',
  },
  {
    id: 'fieldwork',
    label: '02 · Instalasi',
    title: 'Pemasangan rapi di plafon tanpa kabel berantakan',
    description:
      'Setiap tarikan kabel melewati jalur plafon dan pipa pelindung, diikuti kalibrasi sudut kamera bersama pemilik lokasi agar area kasir, koridor, dan pintu masuk terpantau utuh.',
    location: 'Kedaton, Bandar Lampung',
    durationSec: 7,
    image: IMAGES.technicianInstall,
    imageAlt: 'Teknisi memasang dan mengkalibrasi kamera dome IP di plafon kantor',
    specs: 'Turret Dome · Cat6 Full Copper · Uji Sudut Langsung',
  },
  {
    id: 'rack',
    label: '03 · Jaringan',
    title: 'Standar manajemen kabel dan rack server kantor',
    description:
      'Jalur LAN kamera dipisahkan dari jaringan operasional karyawan melalui VLAN dan pelabelan port satu per satu, sehingga pelacakan gangguan di kemudian hari selesai dalam hitungan menit.',
    location: 'Tanjung Karang Pusat',
    durationSec: 7,
    image: IMAGES.serverRack,
    imageAlt: 'Penataan patch panel dan switch PoE di dalam rack server kantor',
    specs: 'Switch PoE Managed · Patch Panel 24 Port · Fiber Uplink',
  },
  {
    id: 'warehouse',
    label: '04 · Malam Hari',
    title: 'Kejelasan area bongkar muat saat petang hingga dini hari',
    description:
      'Kombinasi kamera ber-aperture lebar dan penataan lampu dermaga memungkinkan pencatatan pergerakan armada truk serta nomor pintu gudang tanpa silau.',
    location: 'Panjang, Bandar Lampung',
    durationSec: 7,
    image: IMAGES.warehouseNight,
    imageAlt: 'Area bongkar muat gudang logistik pada malam hari terpantau kamera CCTV tiang baja',
    specs: 'Outdoor Night Vision · NVR 32 Ch · Arsip 30 Hari',
  },
];

export type PackageCategory = 'semua' | 'cctv' | 'jaringan' | 'akses';

export interface PackageItem {
  id: string;
  category: Exclude<PackageCategory, 'semua'>;
  categoryLabel: string;
  name: string;
  bestFor: string;
  priceDisplay: string;
  priceNote: string;
  specs: string[];
  featured?: boolean;
}

export const PACKAGES: PackageItem[] = [
  {
    id: 'cctv-4ch-hd',
    category: 'cctv',
    categoryLabel: 'CCTV Analog HD',
    name: 'Paket 4 Kamera Rumah & Toko',
    bestFor: 'Rumah tinggal, kios, atau gerai ukuran sedang',
    priceDisplay: 'Rp 3.450.000',
    priceNote: 'Estimasi terima beres incl. jasa pasang',
    specs: [
      '4 unit kamera 2 MP Indoor/Outdoor (bebas kombinasi)',
      '1 DVR 4 channel + HDD Surveillance 500 GB',
      'Kabel coaxial RG59 + power hingga 60 meter',
      'Setting pantau HP, adaptor sentral, garansi 1 tahun',
    ],
  },
  {
    id: 'cctv-8ch-colorvu',
    category: 'cctv',
    categoryLabel: 'CCTV Warna Malam',
    name: 'Paket 8 Kamera ColorVu 4 MP',
    bestFor: 'Ruko 2 lantai, kafe, klinik, dan minimarket',
    priceDisplay: 'Rp 6.850.000',
    priceNote: 'Estimasi terima beres incl. jasa pasang',
    featured: true,
    specs: [
      '8 unit kamera 4 MP Full Color 24 jam + audio mic',
      '1 DVR 8 channel H.265+ + HDD Surveillance 2 TB',
      'Kabel RG59 + power hingga 120 meter + klem rapi',
      'Akses multi-user HP/PC, box panel, garansi 2 tahun',
    ],
  },
  {
    id: 'cctv-ip-poe',
    category: 'cctv',
    categoryLabel: 'IP Camera PoE',
    name: 'Paket 8 Kamera IP 4K Bisnis',
    bestFor: 'Kantor modern, showroom, gudang, dan sekolah',
    priceDisplay: 'Rp 11.400.000',
    priceNote: 'Estimasi terima beres incl. switch PoE',
    specs: [
      '8 unit IP Camera PoE 4 MP/8 MP tahan cuaca IP67',
      '1 NVR 16 channel + Switch PoE Gigabit + HDD 4 TB',
      'Kabel LAN Cat6 murni tembaga + jalur conduit rapi',
      'Siap ekspansi tambah titik hingga 16 kamera',
    ],
  },
  {
    id: 'jaringan-office',
    category: 'jaringan',
    categoryLabel: 'Jaringan & Wi-Fi',
    name: 'Penataan LAN & Wi-Fi Kantor',
    bestFor: 'Kantor 10–30 karyawan, ruko coworking, atau hotel kecil',
    priceDisplay: 'Mulai Rp 4.200.000',
    priceNote: 'Menyesuaikan jumlah titik & panjang kabel',
    specs: [
      'Survey cakupan sinyal dan pemetaan titik access point',
      'Penarikan kabel Cat6 dengan pelabelan setiap port',
      'Setup router MikroTik, VLAN tamu, dan QoS bandwidth',
      'Dokumentasi topologi sederhana untuk tim internal',
    ],
  },
  {
    id: 'akses-biometrik',
    category: 'akses',
    categoryLabel: 'Kontrol Akses',
    name: 'Paket Pintu Akses Biometrik',
    bestFor: 'Pintu kaca kantor, ruang server, dan ruang keuangan',
    priceDisplay: 'Rp 2.750.000',
    priceNote: 'Per satu pintu lengkap jasa instalasi',
    specs: [
      '1 unit terminal sidik jari + kartu RFID + PIN',
      'Magnetic lock 280 kg / dropbolt sesuai tipe pintu',
      'Exit button stainless + emergency break glass',
      'Integrasi software tarik laporan jam masuk & keluar',
    ],
  },
  {
    id: 'maintenance-it',
    category: 'jaringan',
    categoryLabel: 'Maintenance IT',
    name: 'Servis & Perawatan Berkala',
    bestFor: 'Usaha yang sudah punya CCTV & jaringan aktif',
    priceDisplay: 'Rp 650.000 / bln',
    priceNote: 'Kontrak minimal 3 bulan (area Bandar Lampung)',
    specs: [
      'Kunjungan inspeksi fisik 1x/bulan + pembersihan lensa',
      'Audit kapasitas harddisk, tanggal DVR/NVR, dan backup',
      'Respon perbaikan prioritas di hari kerja yang sama',
      'Laporan ringkas kondisi perangkat setiap akhir kunjungan',
    ],
  },
];

export type PortfolioCategory = 'semua' | 'cctv' | 'jaringan' | 'akses';

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'semua'>;
  categoryLabel: string;
  location: string;
  year: string;
  scopeShort: string;
  image: string;
  imageAlt: string;
  challenge: string;
  solution: string;
  outcome: string;
  specs: string[];
}

export const PORTFOLIO: PortfolioProject[] = [
  {
    id: 'wangsa-jaya',
    title: 'Gudang Distribusi Wangsa Jaya',
    category: 'cctv',
    categoryLabel: 'CCTV Industri',
    location: 'Panjang, Bandar Lampung',
    year: '2025',
    scopeShort: '24 Titik IP Camera · NVR 32 Ch',
    image: IMAGES.warehouseNight,
    imageAlt: 'Gudang distribusi Wangsa Jaya di Panjang saat senja dengan kamera CCTV perimeter',
    challenge:
      'Area bongkar muat seluas 2.400 m² memiliki banyak titik gelap di malam hari dan catatan selisih muatan truk yang sulit diverifikasi.',
    solution:
      'Pemasangan 24 titik IP Camera outdoor beresolusi 4 MP dengan sudut sorot tumpang tindih pada setiap pintu loading dock, pos jaga, dan jalur keluar masuk armada.',
    outcome:
      'Seluruh 8 dermaga terekam jelas siang dan malam selama 30 hari penuh; waktu pengecekan ulang kejadian turun dari hitungan jam menjadi di bawah 3 menit.',
    specs: [
      '24x IP Camera PoE Outdoor IP67',
      'NVR 32 Channel + Dual HDD 8 TB',
      'Fiber Optik antar pos keamanan & kantor',
      'Durasi pengerjaan: 5 hari kerja',
    ],
  },
  {
    id: 'kantor-enggal',
    title: 'Kantor Konsultan & Studio Enggal',
    category: 'cctv',
    categoryLabel: 'CCTV & Eksterior',
    location: 'Enggal, Bandar Lampung',
    year: '2026',
    scopeShort: '12 Titik IP Camera · Pantau Multi-Device',
    image: IMAGES.heroFacade,
    imageAlt: 'Gedung kantor dua lantai di Enggal dengan instalasi kamera bullet IP di bawah kanopi',
    challenge:
      'Manajemen menginginkan sistem pengawasan perimeter dan interior tanpa merusak tampilan beton ekspos serta kaca penuh pada bangunan baru.',
    solution:
      'Kamera bullet matte-white dipasang presisi di bawah garis soffit beton dengan jalur pipa conduit tersembunyi mengikuti rangka kusen aluminium.',
    outcome:
      'Seluruh area parkir, lobi, dan ruang rapat terpantau mulus dari ponsel pimpinan tanpa kabel terlihat di fasad luar.',
    specs: [
      '12x IP Camera 4 MP ColorVu',
      'Switch PoE Managed 16 Port',
      'Akses live view 4 perangkat direksi',
      'Durasi pengerjaan: 2 hari kerja',
    ],
  },
  {
    id: 'rack-tanjung-karang',
    title: 'Penataan Rack Server & Jaringan Ruko 3 Lantai',
    category: 'jaringan',
    categoryLabel: 'Jaringan IT',
    location: 'Tanjung Karang Pusat',
    year: '2025',
    scopeShort: '36 Titik LAN · Rack Wallmount 12U',
    image: IMAGES.serverRack,
    imageAlt: 'Lemari rack server 12U dengan kabel patch panel tertata rapi di Tanjung Karang',
    challenge:
      'Kabel jaringan lama kusut tanpa label sehingga sering terjadi putus koneksi di lantai kasir dan tim teknis kesulitan saat menambah perangkat baru.',
    solution:
      'Perombakan total ke patch panel terstruktur dengan kabel Cat6 berlabel port di kedua ujung, pemisahan VLAN CCTV dan LAN operasional, serta penambahan UPS rack.',
    outcome:
      'Downtime jaringan bulanan turun drastis dan setiap lantai memperoleh kecepatan penuh gigabit secara merata.',
    specs: [
      '36x Titik LAN Cat6 + 4x Access Point',
      '3x Managed PoE Switch & Patch Panel',
      'Fiber uplink antar lantai',
      'Durasi pengerjaan: 3 hari kerja',
    ],
  },
  {
    id: 'akses-way-halim',
    title: 'Sistem Akses Pintu & Absensi Karyawan',
    category: 'akses',
    categoryLabel: 'Kontrol Akses',
    location: 'Way Halim, Bandar Lampung',
    year: '2026',
    scopeShort: '4 Pintu Kaca · Biometrik & RFID',
    image: IMAGES.officeAccess,
    imageAlt: 'Terminal akses pintu sidik jari dan RFID di lobi kantor modern Way Halim',
    challenge:
      'Tamu bebas keluar masuk koridor belakang dan ruang arsip, sementara rekap absensi masih dilakukan manual di buku harian.',
    solution:
      'Instalasi 4 set kontrol akses sidik jari dan kartu RFID pada pintu kaca utama, ruang keuangan, serta ruang server lengkap dengan cadangan baterai 6 jam.',
    outcome:
      'Akses ruang sensitif kini tercatat per pengguna dan laporan kehadiran karyawan dapat ditarik ke Excel dalam satu klik.',
    specs: [
      '4x Terminal Biometrik & RFID',
      'Dropbolt + Magnetic Lock heavy-duty',
      'Mini UPS cadangan listrik',
      'Durasi pengerjaan: 2 hari kerja',
    ],
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: 'Apakah harga paket sudah termasuk ongkos pasang dan setting HP?',
    answer:
      'Ya. Estimasi paket yang tercantum sudah mencakup pemasangan unit, penarikan kabel sesuai batas meter paket, setting rekaman, serta pengaturan aplikasi pantau di ponsel Anda. Biaya tambahan hanya muncul jika ada kelebihan panjang kabel atau kebutuhan pipa conduit ekstra di lapangan.',
  },
  {
    question: 'Apakah bisa survei lokasi dulu sebelum memutuskan pasang?',
    answer:
      'Bisa. Untuk wilayah Kota Bandar Lampung kami menyediakan survei lokasi gratis agar jumlah titik kamera, sudut lensa, dan jalur kabel yang ditawarkan benar-benar sesuai kondisi bangunan, bukan sekadar tebakan.',
  },
  {
    question: 'Bagaimana dengan garansi perangkat dan pekerjaan pemasangan?',
    answer:
      'Unit kamera, DVR/NVR, dan harddisk surveillance mengikuti garansi resmi distributor 1 hingga 3 tahun tergantung seri yang dipilih. Selain itu kami memberikan garansi pengerjaan (instalasi, konektor, dan setting) selama 6 bulan penuh.',
  },
  {
    question: 'Apakah Brait CCTV melayani luar Kota Bandar Lampung?',
    answer:
      'Selain seluruh kecamatan di Kota Bandar Lampung, tim kami rutin mengerjakan instalasi di Natar, Lampung Selatan, Pesawaran, Pringsewu, dan Kota Metro dengan penyesuaian biaya transportasi tim yang diinformasikan di awal.',
  },
  {
    question: 'Bisakah memperbaiki CCTV lama yang sebelumnya dipasang vendor lain?',
    answer:
      'Bisa. Kami melayani pengecekan CCTV mati, ganti harddisk penuh/rusak, pindah titik kamera, perapian kabel kusut, hingga mengaktifkan kembali akses pantau online di HP untuk sistem merek Hikvision, Dahua, Hilook, Ezviz, maupun merek lain.',
  },
];
