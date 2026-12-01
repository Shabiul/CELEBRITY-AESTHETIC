import type { MetadataRoute } from "next";
import { treatments } from "@/lib/treatments";
import { SITE_URL } from "@/lib/constants";
import {
  categoryImages,
  clinicSpaceImages,
  getTreatmentImage,
  interiorImage,
  teamPhotos,
} from "@/lib/images";

// ponytail: bump on each content release; Google ignores a lastmod that changes on every build.
const LAST_MODIFIED = new Date("2026-10-07");

// Only self-hosted images belong in our image sitemap.
const imgs = (...items: { src: string }[]) =>
  items.filter((i) => i.src.startsWith("/")).map((i) => `${SITE_URL}${i.src}`);

const pages: { path: string; images?: string[] }[] = [
  {
    path: "",
    images: imgs(interiorImage, ...Object.values(categoryImages)),
  },
  { path: "/about", images: imgs(...clinicSpaceImages, ...teamPhotos) },
  { path: "/treatments", images: imgs(...Object.values(categoryImages)) },
  { path: "/pmu-services", images: imgs(categoryImages.pmu) },
  { path: "/results", images: imgs(clinicSpaceImages[2]) },
  { path: "/faq" },
  { path: "/contact", images: imgs(interiorImage) },
  { path: "/privacy" },
  { path: "/terms" },
  ...treatments.map((t) => ({
    path: `/treatments/${t.slug}`,
    images: imgs(getTreatmentImage(t)),
  })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(({ path, images }) => ({
    url: `${SITE_URL}${path || "/"}`,
    lastModified: LAST_MODIFIED,
    ...(images && { images }),
  }));
}
