import type { Metadata } from "next";

// Forge: Bible & Faith on the App Store. Shows Apple's "not available" page until the app is approved.
export const APP_STORE_ID = "6755938712";
export const APP_STORE_URL = `https://apps.apple.com/app/id${APP_STORE_ID}`;

// Metadata for an inner page, so a shared link shows that page rather than the home page.
// Setting openGraph here replaces the inherited one, so the share image is named again.
const IMAGE = {
  url: "/opengraph-image.png",
  type: "image/png",
  width: 1200,
  height: 630,
  alt: "Forge: Understand the Bible. Grow closer to God. A Bible with Lumen in it, a guide who explains what you read.",
};

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const full = `${title} | Forge`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "en_US", siteName: "Forge", url: path, title: full, description, images: [IMAGE] },
    twitter: { card: "summary_large_image", title: full, description, images: [IMAGE] },
  };
}
