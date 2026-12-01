import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCarItems, getCarBySlug } from "@/lib/listings";
import { ListingDetail, spec } from "@/components/listings/ListingDetail";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getCarItems().map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const item = getCarBySlug(slug);
  if (!item) return { title: "Car not found" };
  return {
    title: item.title,
    description: `${item.description} Picture car rental inquiry via R-ENT.CO.`,
  };
}

export default async function CarItemPage({ params }: Params) {
  const { slug } = await params;
  const item = getCarBySlug(slug);
  if (!item) notFound();

  return (
    <ListingDetail
      item={item}
      world="Cars"
      browseHref="/cars"
      browseLabel="Cars"
      baseUrl="https://r-ent.co/cars"
      specRows={[
        { label: "Year", value: spec(item.year) },
        { label: "Make", value: spec(item.make) },
        { label: "Model", value: spec(item.model) },
        { label: "Colour", value: spec(item.colour) },
        {
          label: "Running",
          value:
            item.running === "running"
              ? "Running"
              : item.running === "static"
                ? "Static only"
                : item.running === "both"
                  ? "Running or static"
                  : spec(""),
        },
        { label: "Driver", value: spec(item.driver_note) },
        { label: "Delivery", value: spec(item.delivery_note) },
      ]}
    />
  );
}
