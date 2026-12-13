import type { Metadata } from "next";

export const SITE_URL = "https://genovity.com";

export const OG_IMAGE = {
  url: "/brand/og-genovity.png",
  width: 1200,
  height: 630,
  alt: "Genovity — offshore software engineering from Cairo, Egypt",
};

type PageMeta = { title: string; description: string; path: string; absoluteTitle?: boolean };

export function pageMetadata({ title, description, path, absoluteTitle = false }: PageMeta): Metadata {
  const socialTitle = absoluteTitle ? title : `${title} | Genovity`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "Genovity",
      title: socialTitle,
      description,
      url: `${SITE_URL}${path}`,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
