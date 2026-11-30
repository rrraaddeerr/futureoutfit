import { Suspense } from "react";
import type { Metadata } from "next";
import { getLocationItems, worldImages } from "@/lib/listings";
import { ListingBrowser } from "@/components/listings/ListingBrowser";
import { WorldEmpty } from "@/components/listings/WorldEmpty";

export const metadata: Metadata = {
  title: "Locations",
};

export default function LocationsPage() {
  const items = getLocationItems();

  if (items.length === 0) {
    return <WorldEmpty world="Locations" image={worldImages.locations} />;
  }

  return (
    <>
      <section className="page-head page-head--world">
        <div className="wrap">
          <h1>Locations</h1>
        </div>
      </section>
      <Suspense fallback={null}>
        <ListingBrowser items={items} basePath="/locations" noun="spaces" />
      </Suspense>
    </>
  );
}
