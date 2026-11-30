import { Suspense } from "react";
import type { Metadata } from "next";
import { getWardrobeItems, worldImages } from "@/lib/listings";
import { ListingBrowser } from "@/components/listings/ListingBrowser";
import { WorldEmpty } from "@/components/listings/WorldEmpty";

export const metadata: Metadata = {
  title: "Wardrobe",
};

export default function WardrobePage() {
  const items = getWardrobeItems();

  if (items.length === 0) {
    return <WorldEmpty world="Wardrobe" image={worldImages.wardrobe} />;
  }

  return (
    <>
      <section className="page-head page-head--world">
        <div className="wrap">
          <h1>Wardrobe</h1>
        </div>
      </section>
      <Suspense fallback={null}>
        <ListingBrowser items={items} basePath="/wardrobe" noun="pieces" />
      </Suspense>
    </>
  );
}
