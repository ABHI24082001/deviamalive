import FastImage from "@d11/react-native-fast-image";
import { PageLayout } from "../types/gallery";
import { buildImageUrls, buildVideoUrls } from "./cdn";

/**
 * Prefetch next page images + thumbnails
 */
export const prefetchPage = (page?: PageLayout) => {
  if (!page) return;

  const items = [page.left, page.rightTop, page.rightBottom];

  const urls = items.flatMap((item) => {
    if (item.type === "image") {
      const { processed } = buildImageUrls(item.src);
      return [{ uri: processed }];
    } else {
      const { processedPoster } = buildVideoUrls(item.src);
      return [{ uri: processedPoster }];
    }
  });

  FastImage.preload(urls);
};