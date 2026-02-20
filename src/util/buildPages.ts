import { GalleryItem, PageLayout } from "../types/gallery";

const TARGET_RATIO = 9 / 16; // 0.5625

type Options = {
  lookahead?: number;
};

/**
 * Deterministic pure function.
 * - Preserves API order as much as possible
 * - Selects closest 9:16 video page-by-page
 * - Only 1 video per page
 */
export function buildPages(
  items: GalleryItem[],
  opts?: Options
): PageLayout[] {
  const lookahead = opts?.lookahead ?? 12;

  const remaining: GalleryItem[] = [...items];
  const pages: PageLayout[] = [];

  while (remaining.length > 0) {
    let selectedVideoIndex: number | null = null;

    // 🔎 Lookahead window for video selection
    const window = remaining.slice(0, lookahead);

    const videoCandidates = window
      .map((item, index) => ({ item, index }))
      .filter((x) => x.item.type === "video");

    if (videoCandidates.length > 0) {
      let best = videoCandidates[0];

      for (let i = 1; i < videoCandidates.length; i++) {
        const curr = videoCandidates[i];

        const currDiff = Math.abs(
          (curr.item.aspectRatio ?? 1) - TARGET_RATIO
        );

        const bestDiff = Math.abs(
          (best.item.aspectRatio ?? 1) - TARGET_RATIO
        );

        if (currDiff < bestDiff) {
          best = curr;
        }
      }

      selectedVideoIndex = best.index;
    }

    let selectedVideo: GalleryItem | null = null;

    if (selectedVideoIndex !== null) {
      selectedVideo = remaining[selectedVideoIndex];
      remaining.splice(selectedVideoIndex, 1);
    }

    // 📷 Collect images (preserve order)
    const images: GalleryItem[] = [];
    for (let i = 0; i < remaining.length && images.length < 2; i++) {
      if (remaining[i].type === "image") {
        images.push(remaining[i]);
      }
    }

    // Remove selected images from remaining
    images.forEach((img) => {
      const index = remaining.indexOf(img);
      if (index !== -1) remaining.splice(index, 1);
    });

    let left: GalleryItem;
    let rightTop: GalleryItem;
    let rightBottom: GalleryItem;

    // 🎥 Preferred layout
    if (selectedVideo && images.length >= 2) {
      left = selectedVideo;
      rightTop = images[0];
      rightBottom = images[1];
    }
    // Not enough images → fallback
    else if (selectedVideo && images.length === 1) {
      left = images[0];
      rightTop = selectedVideo;
      rightBottom =
        remaining.shift() ?? selectedVideo; // safe fallback
    }
    // No video
    else {
      const first = images[0] ?? remaining.shift();
      const second = images[1] ?? remaining.shift();
      const third = remaining.shift();

      if (!first || !second || !third) break;

      left = first;
      rightTop = second;
      rightBottom = third;
    }

    pages.push({
      left,
      rightTop,
      rightBottom,
    });
  }

  return pages;
}