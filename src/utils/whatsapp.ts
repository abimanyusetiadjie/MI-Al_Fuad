import { SITE_CONFIG } from '../data/siteConfig';

export const TARGET_UNIT_OPTIONS = [
  'RA Al-Fuad',
  'MI TPI Al-Fuad (Setara SD Islam)',
  'SMP-IT Al-Fuad',
  'SMK-IT Al-Fuad',
  'Pondok Pesantren',
] as const;

export const GENDER_OPTIONS = [
  'Laki-laki (Putra)',
  'Perempuan (Putri)',
] as const;

export const QURAN_READING_LEVEL_OPTIONS = [
  'Belum mengenal huruf Hijaiyah (Dari Nol)',
  'Tahap Iqra / Belajar Membaca',
  "Sudah Lancar Membaca Al-Qur'an",
  'Sudah Memiliki Hafalan Juz 30',
] as const;

export type TargetUnitOption = (typeof TARGET_UNIT_OPTIONS)[number];
export type GenderOption = (typeof GENDER_OPTIONS)[number];
export type QuranReadingLevelOption = (typeof QURAN_READING_LEVEL_OPTIONS)[number];

export interface PpdbInquiryInput {
  studentName: string;
  targetUnit: TargetUnitOption;
  gender?: GenderOption;
  previousSchoolOrAge?: string;
  parentName: string;
  domicileArea: string;
  whatsappNumber: string;
  quranReadingLevel?: QuranReadingLevelOption;
  additionalNotes?: string;
}

export interface ValidationIssue {
  path: [keyof PpdbInquiryInput];
  message: string;
}

export type PpdbValidationResult =
  | { success: true; data: PpdbInquiryInput }
  | { success: false; issues: ValidationIssue[] };

const WA_PHONE_REGEX = /^(\+62|62|0)8[1-9][0-9]{6,11}$/;

/**
 * Validator TypeScript murni tanpa dependensi eksternal (menghemat ~54 KB client JS).
 */
export function validatePpdbInquiry(raw: Record<string, string>): PpdbValidationResult {
  const issues: ValidationIssue[] = [];

  const studentName = (raw.studentName ?? '').trim();
  const targetUnit = (raw.targetUnit ?? '').trim();
  const gender = (raw.gender ?? '').trim();
  const previousSchoolOrAge = (raw.previousSchoolOrAge ?? '').trim();
  const parentName = (raw.parentName ?? '').trim();
  const domicileArea = (raw.domicileArea ?? '').trim();
  const whatsappNumber = (raw.whatsappNumber ?? '').trim().replace(/[\s-]/g, '');
  const quranReadingLevel = (raw.quranReadingLevel ?? '').trim();
  const additionalNotes = (raw.additionalNotes ?? '').trim();

  if (studentName.length < 3) {
    issues.push({ path: ['studentName'], message: 'Nama lengkap calon siswa minimal 3 karakter' });
  } else if (studentName.length > 80) {
    issues.push({ path: ['studentName'], message: 'Nama terlalu panjang (maksimal 80 karakter)' });
  }

  const isTargetUnitValid = (TARGET_UNIT_OPTIONS as readonly string[]).includes(targetUnit);
  if (!isTargetUnitValid) {
    issues.push({ path: ['targetUnit'], message: 'Mohon pilih jenjang pendidikan tujuan' });
  }

  if (gender && !(GENDER_OPTIONS as readonly string[]).includes(gender)) {
    issues.push({ path: ['gender'], message: 'Pilihan jenis kelamin tidak valid' });
  }

  if (previousSchoolOrAge.length > 100) {
    issues.push({ path: ['previousSchoolOrAge'], message: 'Asal sekolah / usia maksimal 100 karakter' });
  } else if (targetUnit !== 'RA Al-Fuad' && previousSchoolOrAge.length < 2) {
    issues.push({
      path: ['previousSchoolOrAge'],
      message: 'Mohon isi asal sekolah sebelumnya atau usia anak (opsional khusus jenjang RA)',
    });
  }

  if (parentName.length < 3) {
    issues.push({ path: ['parentName'], message: 'Nama Ayah/Bunda atau Wali minimal 3 karakter' });
  } else if (parentName.length > 80) {
    issues.push({ path: ['parentName'], message: 'Nama orang tua terlalu panjang' });
  }

  if (domicileArea.length < 3) {
    issues.push({
      path: ['domicileArea'],
      message: 'Mohon isi kelurahan/perumahan domisili (contoh: Poris Gaga / Poris Indah)',
    });
  } else if (domicileArea.length > 100) {
    issues.push({ path: ['domicileArea'], message: 'Domisili terlalu panjang' });
  }

  if (!WA_PHONE_REGEX.test(whatsappNumber)) {
    issues.push({
      path: ['whatsappNumber'],
      message: 'Nomor WhatsApp tidak valid (contoh: 081234567890)',
    });
  }

  if (quranReadingLevel && !(QURAN_READING_LEVEL_OPTIONS as readonly string[]).includes(quranReadingLevel)) {
    issues.push({ path: ['quranReadingLevel'], message: 'Pilihan kemampuan mengaji tidak valid' });
  }

  if (additionalNotes.length > 500) {
    issues.push({ path: ['additionalNotes'], message: 'Pertanyaan tambahan maksimal 500 karakter' });
  }

  if (issues.length > 0) {
    return { success: false, issues };
  }

  return {
    success: true,
    data: {
      studentName,
      targetUnit: targetUnit as TargetUnitOption,
      gender: gender ? (gender as GenderOption) : undefined,
      previousSchoolOrAge: previousSchoolOrAge || undefined,
      parentName,
      domicileArea,
      whatsappNumber,
      quranReadingLevel: quranReadingLevel ? (quranReadingLevel as QuranReadingLevelOption) : undefined,
      additionalNotes: additionalNotes || undefined,
    },
  };
}

export interface QuickWhatsAppOptions {
  unitName?: string;
  customMessage?: string;
  adminWa?: string;
}

/**
 * Menyusun template pesan WhatsApp formal PPDB yang rapi untuk Sekretariat YPI Al-Fuad.
 */
export function formatWhatsAppPpdbMessage(data: PpdbInquiryInput): string {
  const lines: string[] = [
    "Assalamu'alaikum Warahmatullahi Wabarakatuh,",
    `Panitia PPDB *${SITE_CONFIG.shortName}* (TA ${SITE_CONFIG.academicYear}),`,
    '',
    'Saya Ayah/Bunda/Wali Murid bermaksud mendaftarkan/mengajukan konsultasi PPDB dengan data berikut:',
    `• *Nama Lengkap Calon Siswa:* ${data.studentName}`,
    `• *Jenjang Tujuan:* ${data.targetUnit}`,
  ];

  if (data.gender) {
    lines.push(`• *Jenis Kelamin:* ${data.gender}`);
  }

  if (data.previousSchoolOrAge && data.previousSchoolOrAge.trim().length > 0) {
    lines.push(`• *Asal Sekolah / Usia:* ${data.previousSchoolOrAge.trim()}`);
  } else if (data.targetUnit === 'RA Al-Fuad') {
    lines.push('• *Asal Sekolah / Usia:* Pendaftar Baru Usia Dini (RA/TK)');
  }

  if (data.quranReadingLevel) {
    lines.push(`• *Kemampuan Mengaji:* ${data.quranReadingLevel}`);
  }

  lines.push(
    `• *Nama Orang Tua/Wali:* ${data.parentName}`,
    `• *Domisili / Kelurahan:* ${data.domicileArea}`,
    `• *No. WhatsApp Aktif:* ${data.whatsappNumber}`,
  );

  if (data.additionalNotes && data.additionalNotes.trim().length > 0) {
    lines.push(`• *Pertanyaan Tambahan:* ${data.additionalNotes.trim()}`);
  }

  lines.push(
    '',
    'Mohon informasi jadwal observasi, rincian biaya daftar ulang, serta kelengkapan berkasnya. Terima kasih.',
    "Wassalamu'alaikum Warahmatullahi Wabarakatuh.",
  );

  return lines.join('\n');
}

/**
 * Membuat tautan WhatsApp Deep Link (URL-encoded) untuk form pendaftaran PPDB.
 */
export function buildWhatsAppPpdbUrl(
  data: PpdbInquiryInput,
  adminWa: string = SITE_CONFIG.contact.whatsappPrimary,
): string {
  const cleanPhone = adminWa.replace(/[^0-9]/g, '');
  const message = formatWhatsAppPpdbMessage(data);
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

/**
 * Membuat tautan WhatsApp cepat untuk konsultasi umum atau tombol CTA tiap jenjang.
 */
export function buildQuickWhatsAppUrl(options: QuickWhatsAppOptions = {}): string {
  const {
    unitName,
    customMessage,
    adminWa = SITE_CONFIG.contact.whatsappPrimary,
  } = options;

  const cleanPhone = adminWa.replace(/[^0-9]/g, '');

  if (customMessage && customMessage.trim().length > 0) {
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(customMessage.trim())}`;
  }

  const defaultText = unitName
    ? [
        `Assalamu'alaikum Admin PPDB *${SITE_CONFIG.shortName}*,`,
        '',
        `Saya Ayah/Bunda calon wali murid ingin berkonsultasi mengenai pendaftaran TA ${SITE_CONFIG.academicYear} dan rincian biaya untuk jenjang *${unitName}*.`,
        'Mohon informasinya. Terima kasih.',
      ].join('\n')
    : [
        `Assalamu'alaikum Admin PPDB *${SITE_CONFIG.shortName}*,`,
        '',
        `Saya ingin berkonsultasi mengenai pendaftaran peserta didik baru (PPDB) TA ${SITE_CONFIG.academicYear} dan jadwal survei lokasi sekolah di Poris Gaga.`,
        'Mohon informasinya. Terima kasih.',
      ].join('\n');

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(defaultText)}`;
}
