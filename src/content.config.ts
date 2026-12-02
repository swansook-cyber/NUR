import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
import { categories, series } from './lib/taxonomy';

const categoryIds = categories.map(([id]) => id);
const seriesIds = series.map((item) => item.id);
const reference = z.object({ label: z.string().min(1), url: z.url().optional(), edition: z.string().optional() });
const correction = z.object({ date: z.coerce.date(), summary: z.string().min(1), reviewer: z.string().min(1) });
const base = z.object({
  contentId: z.string().regex(/^nur-[a-z0-9-]+$/), slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(1), description: z.string().min(1),
  contentType: z.enum(['article','knowledge','video']), categories: z.array(z.enum(categoryIds as [string,...string[]])).min(1),
  tags: z.array(z.string().min(1)).default([]), thumbnail: z.string().optional(), author: z.string().min(1),
  language: z.enum(['th','ar','en']).default('th'), seriesId: z.enum(seriesIds as [string,...string[]]).optional(),
  episodeNumber: z.number().int().positive().optional(), createdDate: z.coerce.date(), updatedDate: z.coerce.date(),
  publishedDate: z.coerce.date().optional(), reviewStatus: z.enum(['draft','under-review','approved','published','archived']),
  reviewer: z.string().optional(), reviewedDate: z.coerce.date().optional(), references: z.array(reference).default([]),
  relatedContent: z.array(z.string()).default([]), correctionHistory: z.array(correction).default([]),
  sourceUrl: z.url().optional(), license: z.string().optional(), evidenceNotes: z.string().optional(),
  originalArabic: z.string().optional(), thaiTranslation: z.string().optional(), translationEdition: z.string().optional(),
  quranSurah: z.number().int().min(1).max(114).optional(), quranAyah: z.string().optional(),
  hadithCollection: z.string().optional(), hadithReference: z.string().optional(), hadithAuthenticity: z.string().optional(),
  tafsirReference: z.string().optional(), aiAssistedText: z.string().optional(), explanation: z.string().optional(),
  ownershipType: z.enum(['original','selected']).optional(), youtubeVideoId: z.string().regex(/^[A-Za-z0-9_-]{11}$/).optional(),
  originalChannel: z.string().optional(), speaker: z.string().optional(), contentOwner: z.string().optional(),
  duration: z.string().optional(), orientation: z.enum(['landscape','portrait']).optional(),
  videoFormat: z.enum(['short','lecture','documentary','educational','animation','podcast','quran-learning','history']).optional(),
  attribution: z.string().optional(), embedStatus: z.enum(['allowed','unavailable','unknown']).optional()
}).superRefine((v,ctx) => {
  const error = (path:string,message:string) => ctx.addIssue({code:'custom',path:[path],message});
  if (v.seriesId && !v.episodeNumber) error('episodeNumber','Series entry requires episode number');
  if (v.reviewStatus === 'published') {
    if (!v.publishedDate || !v.reviewer || !v.reviewedDate) error('reviewStatus','Published content requires publication and review evidence');
    if (v.references.length === 0) error('references','Published content requires verified references');
  }
  if (v.contentType === 'video') {
    for (const key of ['ownershipType','youtubeVideoId','contentOwner','sourceUrl','attribution','embedStatus','videoFormat','orientation'] as const) if (!v[key]) error(key,`Video requires ${key}`);
    if (v.ownershipType === 'selected' && !v.originalChannel) error('originalChannel','Selected video requires original channel');
  }
  if (v.contentType === 'knowledge' && !v.license) error('license','Knowledge entry requires usage rights');
  if (v.originalArabic && v.thaiTranslation && !v.translationEdition) error('translationEdition','Translation requires an edition');
});
export const collections = { entries: defineCollection({ loader: glob({pattern:'**/*.{md,mdx}',base: process.env.NUR_TEST_FIXTURES === '1' ? './tests/fixtures' : './src/content/entries'}), schema: base }) };
