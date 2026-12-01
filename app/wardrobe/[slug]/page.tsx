import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getWardrobeItems, getWardrobeBySlug } from "@/lib/listings";
import { ListingDetail, spec } from "@/components/listings/ListingDetail";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getWardrobeItems().map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const item = getWardrobeBySlug(slug);
  if (!item) return { title: "Wardrobe piece not found" };
  return {
    title: item.title,
    description: `${item.description} Wardrobe rental inquiry via R-ENT.CO.`,
  };
}

export default async function WardrobeItemPage({ params }: Params) {
  const { slug } = await params;
  const item = getWardrobeBySlug(slug);
  if (!item) notFound();

  return (
    <ListingDetail
      item={item}
      world="Wardrobe"
      browseHref="/wardrobe"
      browseLabel="Wardrobe"
      baseUrl="https://r-ent.co/wardrobe"
      specRows={[
        { label: "Sizes", value: item.sizes.length > 0 ? item.sizes.join(", ") : spec("") },
        { label: "Quantity", value: spec(item.quantity) },
        { label: "Era", value: spec(item.era) },
        { label: "Style", value: spec(item.style) },
        { label: "Cleaning", value: spec(item.cleaning_note) },
      ]}
    />
  );
}
