import axios from "axios";
import { GalleryItem } from "../types/gallery";

const BASE_URL = "https://dev.iamalive.app/api";

const EXPERIENCE_SLUG =
  "learn-horse-riding-and-trot-down-a-private-forest-trail";

const GALLERY_ENDPOINT =
  `/destinations/experience/${EXPERIENCE_SLUG}?fields=gallery`;
/**
 * Axios instance
 */
const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    Accept: "application/json",
  },

});

/**
 * Normalize API item into GalleryItem
 */
const transformGalleryItem = (
  item: any,
  index: number
): GalleryItem => {
  return {
    _id: item?._id ?? `${item?.src}-${index}`,
    type: item?.type === "video" ? "video" : "image",
    src: item?.src,
    alt: item?.alt ?? "",
    aspectRatio:
      typeof item?.aspectRatio === "number" &&
      item.aspectRatio > 0
        ? item.aspectRatio
        : undefined,
  };
};

/**
 * Fetch Gallery Data
 */
export const fetchGallery = async (): Promise<
  GalleryItem[]
> => {
  try {
    const response = await api.get(GALLERY_ENDPOINT);

    const gallery =
      response?.data?.data?.gallery ?? [];

    if (!Array.isArray(gallery)) {
      console.warn("Gallery is not an array");
      return [];
    }

    return gallery.map(transformGalleryItem);
  } catch (error: any) {
    console.error(
      "❌ Gallery API Error:",
      error?.response?.data || error?.message
    );
    throw new Error("Failed to fetch gallery");
  }
};