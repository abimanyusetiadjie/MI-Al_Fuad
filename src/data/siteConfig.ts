export type UnitId = 'ra' | 'mit' | 'smpit' | 'smkit' | 'pesantren';

export interface SchoolUnitMeta {
  id: UnitId;
  slug: string;
  name: string;
  shortName: string;
  fullName: string;
  npsn: string;
  levelLabel: string;
  shortDesc: string;
  tahfidzTarget: string;
  studyHours: string;
  highlights: readonly string[];
}

export interface DailyRoutineItem {
  time: string;
  activity: string;
  detail: string;
}

export const SITE_CONFIG = {
  foundationName: "Yayasan Pendidikan Islam Tahfidz Qur'an Al-Fuad",
  shortName: 'YPI Al-Fuad Poris Gaga',
  primarySchoolName: 'MI TPI Al-Fuad',
  academicYear: '2027 / 2028',
  siteUrl: 'https://mialfuad.sch.id',
  foundedYear: 1990,
  chairman: 'Drs. KH. Jaelani',
  tagline: "Cintai Al-Qur'an, Raih Masa Depan yang Gemilang",
  description:
    "Lembaga Pendidikan Islam Terpadu & Tahfidz Al-Qur'an sejak 1990 di Poris Gaga, Batuceper, Kota Tangerang (RA, MI TPI setara SD Islam, SMP-IT, SMK-IT & Pondok Pesantren).",
  address: {
    street: 'Jl. Perum Poris Indah Blok Tempe RT 004/RW 005 No. 7, Gg. Masjid At-Taqwa',
    shortStreet: 'Jl. Perum Poris Indah Blok Tempe RT 04/05 No. 7, Gg. Masjid At-Taqwa',
    subdistrict: 'Poris Gaga',
    district: 'Batuceper',
    city: 'Kota Tangerang',
    province: 'Banten',
    postalCode: '15122',
    fullAddress:
      'Jl. Perum Poris Indah Blok Tempe RT 004/RW 005 No. 7, Gg. Masjid At-Taqwa, Kel. Poris Gaga, Kec. Batuceper, Kota Tangerang, Banten 15122',
    coordinates: {
      lat: -6.1742,
      lng: 106.684,
    },
    googleMapsPlaceId: 'ChIJJwAAAFz4aS4RFW21JH9zxGA',
    googleMapsUrl:
      'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJJwAAAFz4aS4RFW21JH9zxGA',
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=-6.1742,106.684+(YPI+Tahfidz+Quran+Al-Fuad+Poris+Gaga)&z=16&output=embed',
    landmarks: [
      '± 5 menit dari Stasiun KRL Poris & kawasan Perum Poris Indah',
      '± 10 menit dari perbatasan Cipondoh & Kalideres (Jakarta Barat)',
      'Masuk melalui Gg. Masjid Jami’ At-Taqwa (lingkungan perumahan tenang & aman)',
    ] as const,
  },
  contact: {
    whatsappPrimary: '6287772144633',
    whatsappDisplay: '0877-7214-4633',
    phoneOffice1: '(021) 55740372',
    phoneOffice2: '(021) 55775714',
    email: 'smpalfuad123@gmail.com',
    operatingHours: 'Senin – Sabtu: 07.00 – 16.00 WIB',
  },
  stats: {
    yearsActive: '35+',
    tahfidzTeachers: 52,
    annualTeacherUmrahReward: 2,
    coreTarget: 'Juz 30 & Terjemah',
    totalUnits: 5,
  },
  dailyRoutine: [
    {
      time: '06.45 – 07.30',
      activity: 'Sambut Pagi, Dhuha & Dzikir',
      detail: 'Pembiasaan salam adab kepada guru, sholat Dhuha berjamaah, dan doa pembuka belajar.',
    },
    {
      time: '07.30 – 09.15',
      activity: 'Halaqah Tahsin & Tahfidz',
      detail: 'Bimbingan mengaji Iqra dari nol, ziyadah hafalan Juz 30, dan pemahaman arti ayat.',
    },
    {
      time: '09.30 – 12.00',
      activity: 'KBM Akademik & PAI Terpadu',
      detail: 'Pembelajaran literasi, numerasi, sains, bahasa, serta kurikulum madrasah Kemenag.',
    },
    {
      time: '12.00 – 14.00',
      activity: 'Dzuhur Berjamaah & Pembinaan',
      detail: 'Sholat Dzuhur berjamaah di Masjid At-Taqwa, istirahat terpantau, dan muraja’ah/ekskul.',
    },
  ] satisfies DailyRoutineItem[],
  units: [
    {
      id: 'ra',
      slug: 'ra',
      name: 'RA / TK Islam Al-Fuad',
      shortName: 'RA / TK Islam',
      fullName: 'Raudhatul Athfal (TK Islam) Al-Fuad',
      npsn: '69887983',
      levelLabel: 'Usia 4 – 6 Tahun (Setara TK)',
      shortDesc:
        "Penanaman cinta Al-Qur'an sejak usia dini melalui pendekatan bermain sambil belajar, pengenalan huruf hijaiyah, hafalan surat pendek, doa harian, dan pembiasaan adab Islami.",
      tahfidzTarget: 'Surat-surat Pendek Pilihan Juz 30 & Doa Harian',
      studyHours: 'Senin – Jumat, 07.30 – 11.00 WIB',
      highlights: [
        'Pengenalan huruf hijaiyah & Iqra menyenangkan dari nol',
        'Hafalan surat pendek & doa keseharian anak Muslim',
        'Stimulasi motorik, kemandirian & adab kepada orang tua',
      ],
    },
    {
      id: 'mit',
      slug: 'mit',
      name: 'MI TPI Al-Fuad',
      shortName: 'MI TPI (SD)',
      fullName: 'Madrasah Ibtidaiyah TPI Al-Fuad (Setara SD Islam)',
      npsn: '69727517',
      levelLabel: 'Kelas 1 – 6 (Setara SD Islam / SDIT)',
      shortDesc:
        "Pendidikan dasar terpadu unggulan yang membimbing anak mengaji dari nol hingga wajib hafal serta memahami arti ayat Juz 30, seimbang dengan kurikulum akademik Kemenag.",
      tahfidzTarget: 'Wajib Hafal & Paham Makna Juz 30 (Kelas 1 – 6)',
      studyHours: 'Senin – Sabtu, 06.45 – 14.00 WIB',
      highlights: [
        'Bimbingan mengaji dari nol tanpa syarat harus sudah lancar membaca',
        'Program Wajib Hafal & Terjemah Arti Ayat Juz 30',
        'Kurikulum terpadu Kemenag & penguatan numerasi-literasi dasar',
      ],
    },
    {
      id: 'smpit',
      slug: 'smpit',
      name: 'SMP-IT Al-Fuad',
      shortName: 'SMP-IT',
      fullName: 'SMP Islam Terpadu Al-Fuad',
      npsn: '20606776',
      levelLabel: 'Kelas 7 – 9 (Menengah Pertama)',
      shortDesc:
        "Penguatan akademik nasional, lanjutan hafalan Al-Qur'an multi-juz, serta pembentukan benteng akhlak remaja yang aman dan terkontrol di era digital.",
      tahfidzTarget: 'Lanjutan Juz 29, Juz 28 & Penguatan Tadabbur Ayat',
      studyHours: 'Senin – Sabtu, 06.45 – 14.30 WIB',
      highlights: [
        'Pembiasaan sholat Dhuha, Dzuhur berjamaah & dzikir pagi',
        'Target hafalan lanjutan Juz 30, Juz 29 hingga Juz 28',
        'Pembinaan karakter remaja, literasi digital & sains terapan',
      ],
    },
    {
      id: 'smkit',
      slug: 'smkit',
      name: 'SMK-IT Al-Fuad',
      shortName: 'SMK-IT',
      fullName: 'SMK Islam Terpadu Al-Fuad',
      npsn: '20613691',
      levelLabel: 'Kelas 10 – 12 (Kejuruan / Vokasi)',
      shortDesc:
        "Mencetak lulusan siap kerja, kuliah, dan berwirausaha dengan kompetensi teknologi informasi & perkantoran praktis sekaligus menjaga muraja'ah hafalan Al-Qur'an.",
      tahfidzTarget: "Pemeliharaan Hafalan (Muraja'ah) & Etika Kerja Islami",
      studyHours: 'Senin – Sabtu, 06.45 – 15.00 WIB',
      highlights: [
        'Praktikum kejuruan teknologi komputer, perkantoran & program PKL',
        'Pendampingan muraja’ah Al-Qur’an & etika kerja amanah',
        'Uji kompetensi keahlian & pembekalan kemandirian wirausaha',
      ],
    },
    {
      id: 'pesantren',
      slug: 'pesantren',
      name: "Pondok Pesantren Al-Fuad",
      shortName: 'Pesantren',
      fullName: "Pondok Pesantren Tahfidz & Majlis Ta'lim YPI Al-Fuad",
      npsn: 'Terdaftar Kemenag',
      levelLabel: 'Santri Mukim, Kalong & Pengajian Masyarakat',
      shortDesc:
        "Pusat pembinaan tahfidz Al-Qur'an intensif, kajian kitab kuning dasar, dan majelis ta'lim rutin bagi santri serta masyarakat Poris Gaga.",
      tahfidzTarget: 'Tahfidz Intensif Multi-Juz, Tajwid Bersanad & Kajian Kitab',
      studyHours: 'Pembinaan Harian Subuh – Isya (Santri) & Kajian Rutin',
      highlights: [
        'Program santri mukim & kalong terintegrasi SMP-IT / SMK-IT',
        'Setoran hafalan harian (ziyadah) & muraja’ah bersama Asatidz Hafidz',
        "Majlis Ta'lim rutin warga Poris Gaga & pengajian kitab fiqih/adab",
      ],
    },
  ] satisfies SchoolUnitMeta[],
} as const;
