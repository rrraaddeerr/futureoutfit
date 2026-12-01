import { Suspense } from "react";
import type { Metadata } from "next";
import { getAllItems, getFacets } from "@/lib/inventory";
import { TapeLabel } from "@/components/TapeLabel";
import { ArchiveBrowser } from "./ArchiveBrowser";

export const metadata: Metadata = {
  title: "Archive",
  description:
    "Search and explore R-ENT.CO's curated, manually verified inventory — filter by category, era, vibe, and source. Manual inquiry only, no checkout.",
};

export default function ArchivePage() {
  const items = getAllItems();
  const facets = getFacets();

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <TapeLabel className="page-head__tape" rotate={-2}>
            The Archive
          </TapeLabel>
          <h1>
            {items.length} objects.<br />
            <span className="hot">Search by function or by world.</span>
          </h1>
          <p className="page-head__lead">
            A curated, manually verified subset of the inventory. Availability is
            not live — every request is confirmed by hand. Nothing here is a
            checkout.
          </p>
        </div>
      </section>

      <Suspense fallback={null}>
        <ArchiveBrowser items={items} facets={facets} />
      </Suspense>
    </>
  );
}
