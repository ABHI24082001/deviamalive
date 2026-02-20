import { useEffect, useMemo, useState, useCallback } from "react";
import { fetchGallery } from "../api/galleryApi";
import { buildPages } from "../util/buildPages";
import { GalleryItem, PageLayout } from "../types/gallery";

type UseGalleryReturn = {
  items: GalleryItem[];
  pages: PageLayout[];
  flatItems: GalleryItem[];
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
};

export const useGallery = (): UseGalleryReturn => {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // =========================
  // Fetch Logic
  // =========================
  const loadGallery = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await fetchGallery();
      setItems(data);
    } catch (err: any) {
      console.error("Gallery hook error:", err);
      setError("Failed to load gallery");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadGallery();
  }, [loadGallery]);

  // =========================
  // Build Pages (Pure Logic)
  // =========================
  const pages: PageLayout[] = useMemo(() => {
    if (!items.length) return [];
    return buildPages(items, { lookahead: 12 });
  }, [items]);

  // =========================
  // Flattened Items (for fullscreen)
  // =========================
  const flatItems: GalleryItem[] = useMemo(() => {
    if (!pages.length) return [];

    return pages.flatMap((page) => [
      page.left,
      page.rightTop,
      page.rightBottom,
    ]);
  }, [pages]);

  return {
    items,
    pages,
    flatItems,
    loading,
    error,
    refresh: loadGallery,
  };
};