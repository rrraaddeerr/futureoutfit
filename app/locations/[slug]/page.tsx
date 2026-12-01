import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocationItems, getLocationBySlug } from "@/lib/listings";
import { ListingDetail, spec } from "@/components/listings/ListingDetail";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getLocationItems().map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const item = getLocationBySlug(slug);
  if (!item) return { title: "Location not found" };
  return {
    title: item.title,
    description: `${item.description} Location rental inquiry via R-ENT.CO.`,
  };
}

export default async function LocationItemPage({ params }: Params) {
  const { slug } = await params;
  const item = getLocationBySlug(slug);
  if (!item) notFound();

  return (
    <ListingDetail
      item={item}
      world="Locations"
      browseHref="/locations"
      browseLabel="Locations"
      baseUrl="https://r-ent.co/locations"
      specRows={[
        { label: "Area", value: spec(item.neighbourhood) },
        { label: "Capacity", value: spec(item.capacity) },
        { label: "Access / load in", value: spec(item.access_note) },
        { label: "Power", value: spec(item.power_note) },
        { label: "Parking", value: spec(item.parking_note) },
        { label: "Hours", value: spec(item.hours_note) },
        { label: "Restrictions", value: spec(item.restrictions_note) },
      ]}
    />
  );
}
