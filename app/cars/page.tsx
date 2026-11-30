import { Suspense } from "react";
import type { Metadata } from "next";
import { getCarItems, worldImages } from "@/lib/listings";
import { ListingBrowser } from "@/components/listings/ListingBrowser";
import { WorldEmpty } from "@/components/listings/WorldEmpty";

export const metadata: Metadata = {
  title: "Cars",
};

export default function CarsPage() {
  const items = getCarItems();

  if (items.length === 0) {
    return <WorldEmpty world="Cars" image={worldImages.cars} />;
  }

  return (
    <>
      <section className="page-head page-head--world">
        <div className="wrap">
          <h1>Cars</h1>
        </div>
      </section>
      <Suspense fallback={null}>
        <ListingBrowser items={items} basePath="/cars" noun="cars" />
      </Suspense>
    </>
  );
}
