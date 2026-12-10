import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// 1. Koleksi Detail Jenjang Pendidikan (src/content/units/*.md)
const units = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/units' }),
  schema: z.object({
    unitId: z.enum(['ra', 'mit', 'smpit', 'smkit', 'pesantren']),
    title: z.string(),
    npsn: z.string(),
    accreditation: z.string().default('Terakreditasi Resmi'),
    studyHours: z.string(),
    tahfidzTarget: z.string(),
    curriculumHighlights: z.array(z.string()).min(3),
    facilities: z.array(z.string()),
    extracurriculars: z.array(z.string()),
    admissionRequirements: z.array(z.string()),
    order: z.number().int().positive(),
  }),
});

// 2. Koleksi Kabar Kegiatan & Wisuda Tahfidz (src/content/news/*.md)
const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string().max(110),
    excerpt: z.string().max(220),
    publishDate: z.coerce.date(),
    category: z.enum(['Wisuda Tahfidz', 'Prestasi Siswa', 'Kegiatan Sekolah', 'Info PPDB']),
    coverAlt: z.string(),
    isFeatured: z.boolean().default(false),
  }),
});

// 3. Koleksi Testimoni Wali Murid & Tokoh (src/content/testimonials/*.json)
const testimonials = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/testimonials' }),
  schema: z.object({
    authorName: z.string(),
    authorRole: z.string(),
    quote: z.string(),
    unitRelated: z.enum(['RA', 'MI TPI', 'SMP-IT', 'SMK-IT', 'Yayasan']),
    isVerified: z.boolean().default(true),
  }),
});

export const collections = {
  units,
  news,
  testimonials,
};
