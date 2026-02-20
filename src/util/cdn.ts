const CDN_BASE = "https://cdn.iamalive.app";
const PROCESSED = "/processed/mobile/";
const PREVIEW = "/processed/preview/";

export const buildImageUrls = (src: string) => ({
  preview: `${CDN_BASE}${PREVIEW}${src}`,
  processed: `${CDN_BASE}${PROCESSED}${src}`,
  original: `${CDN_BASE}/${src}`,
});

export const buildVideoUrls = (src: string) => ({
  processed: `${CDN_BASE}${PROCESSED}${src}`,
  original: `${CDN_BASE}/${src}`,
  previewPoster: `${CDN_BASE}${PREVIEW}${src}.webp`,
  processedPoster: `${CDN_BASE}${PROCESSED}${src}.webp`,
  originalPoster: `${CDN_BASE}/${src}.webp`,
});