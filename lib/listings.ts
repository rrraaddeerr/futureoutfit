import wardrobeData from "@/data/wardrobe.json";
import carsData from "@/data/cars.json";
import locationsData from "@/data/locations.json";
import { getItemsByIds } from "./inventory";
import type {
  AnyListing,
  CarItem,
  LocationItem,
  WardrobeItem,
} from "./types";

/**
 * Data access for the three newer listing worlds: wardrobe, cars, locations.
 * Props stay in lib/inventory.ts and are not touched by this module.
 *
 * Every getter returns public listings only. Entries with `draft: true` are
 * schema examples inside the data files and are filtered out here, so they
 * never reach a page, a sitemap, or the request flow.
 */

const wardrobeAll = wardrobeData as unknown as WardrobeItem[];
const carsAll = carsData as unknown as CarItem[];
const locationsAll = locationsData as unknown as LocationItem[];

const wardrobe = wardrobeAll.filter((i) => !i.draft);
const cars = carsAll.filter((i) => !i.draft);
const locations = locationsAll.filter((i) => !i.draft);

export function getWardrobeItems(): WardrobeItem[] {
  return wardrobe;
}

export function getCarItems(): CarItem[] {
  return cars;
}

export function getLocationItems(): LocationItem[] {
  return locations;
}

export function getWardrobeBySlug(slug: string): WardrobeItem | undefined {
  return wardrobe.find((i) => i.slug === slug);
}

export function getCarBySlug(slug: string): CarItem | undefined {
  return cars.find((i) => i.slug === slug);
}

export function getLocationBySlug(slug: string): LocationItem | undefined {
  return locations.find((i) => i.slug === slug);
}

/**
 * Entry imagery for the four worlds, used on the home tiles and on the
 * zero-listing entry screens. Entry visuals only: they are not listings,
 * carry no prices, and make no claim about stock in the newer worlds.
 * Props and Wardrobe use photographs from the existing props archive:
 * Props is the antler rack chandelier (vpc-50025212), Wardrobe is the
 * carved bamboo wardrobe cabinet (vpc-70001208). No helmet exists in the
 * archive, so Wardrobe uses the strongest wardrobe object on file.
 * Cars and Locations use web reference images added for the preview
 * (public/worlds/), chosen for vibe, not inventory.
 */
export const worldImages = {
  props: "/inventory/50025212.jpg",
  wardrobe: "/inventory/70001208.jpg",
  cars: "/worlds/drift-car.jpg",
  locations: "/worlds/location-warehouse.jpg",
};

/** Public URL for a listing in one of the newer worlds. */
export function listingHref(kind: "wardrobe" | "car" | "location", slug: string): string {
  if (kind === "wardrobe") return `/wardrobe/${slug}`;
  if (kind === "car") return `/cars/${slug}`;
  return `/locations/${slug}`;
}

/** Live public listing counts per world, for home and nav-adjacent displays. */
export function getWorldCounts() {
  return {
    wardrobe: wardrobe.length,
    cars: cars.length,
    locations: locations.length,
  };
}

export interface ResolvedListing {
  item: AnyListing;
  href: string;
  world: string;
}

/**
 * Resolve inquiry-cart ids across all four worlds. The cart stores plain
 * ids, and ids are unique across every data file (see ADDING-LISTINGS.md),
 * so a wardrobe, car, or location id resolves here the same way a prop id
 * does. Unknown or draft ids are skipped.
 */
export function resolveListingsByIds(ids: string[]): ResolvedListing[] {
  const out: ResolvedListing[] = [];
  const propIds: string[] = [];

  const byId = new Map<string, ResolvedListing>();
  for (const item of wardrobe) {
    byId.set(item.id, { item, href: listingHref("wardrobe", item.slug), world: "Wardrobe" });
  }
  for (const item of cars) {
    byId.set(item.id, { item, href: listingHref("car", item.slug), world: "Cars" });
  }
  for (const item of locations) {
    byId.set(item.id, { item, href: listingHref("location", item.slug), world: "Locations" });
  }

  for (const id of ids) {
    const hit = byId.get(id);
    if (hit) out.push(hit);
    else propIds.push(id);
  }

  if (propIds.length > 0) {
    const propsById = new Map(getItemsByIds(propIds).map((i) => [i.id, i]));
    // Keep the request list in the order the visitor added things.
    const resolved = new Map(out.map((r) => [r.item.id, r]));
    return ids
      .map((id) => {
        const existing = resolved.get(id);
        if (existing) return existing;
        const prop = propsById.get(id);
        return prop
          ? { item: prop, href: `/archive/${prop.slug}`, world: "Props" }
          : undefined;
      })
      .filter((r): r is ResolvedListing => Boolean(r));
  }

  return out;
}
