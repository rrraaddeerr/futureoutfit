import type { MetadataRoute } from "next";
import { getAllItems } from "@/lib/inventory";
import { getWardrobeItems, getCarItems, getLocationItems } from "@/lib/listings";

const BASE = "https://r-ent.co";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/archive",
    "/wardrobe",
    "/cars",
    "/locations",
    "/consult",
    "/source",
    "/about",
    "/request",
  ].map((path) => ({
    url: `${BASE}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  const itemRoutes = getAllItems().map((item) => ({
    url: `${BASE}/archive/${item.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const listingRoutes = [
    ...getWardrobeItems().map((item) => `/wardrobe/${item.slug}`),
    ...getCarItems().map((item) => `/cars/${item.slug}`),
    ...getLocationItems().map((item) => `/locations/${item.slug}`),
  ].map((path) => ({
    url: `${BASE}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...itemRoutes, ...listingRoutes];
}
