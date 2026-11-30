"use client";

import { useMemo, useState } from "react";
import type { AnyListing } from "@/lib/types";
import { ListingCard } from "./ListingCard";

/**
 * Browse grid for a newer listing world. Same search and sort behaviour as
 * the props ArchiveBrowser, minus the category facets, since each world is
 * already a single category family.
 */
const SORTS = ["Default", "Price · low to high", "Price · high to low", "A–Z"];

export function ListingBrowser({
  items,
  basePath,
  noun,
}: {
  items: AnyListing[];
  /** Detail route prefix for this world, e.g. "/wardrobe". */
  basePath: string;
  /** Plural noun for the count line, e.g. "pieces", "cars", "spaces". */
  noun: string;
}) {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("Default");

  const results = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = items.filter((item) => {
      if (!q) return true;
      const haystack = [item.title, item.description, item.category, ...item.tags]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    if (sort === "Price · low to high") {
      list = [...list].sort(
        (a, b) =>
          (a.price_week ?? Number.POSITIVE_INFINITY) -
          (b.price_week ?? Number.POSITIVE_INFINITY)
      );
    } else if (sort === "Price · high to low") {
      list = [...list].sort((a, b) => (b.price_week ?? -1) - (a.price_week ?? -1));
    } else if (sort === "A–Z") {
      list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    return list;
  }, [items, search, sort]);

  const hasFilters = search || sort !== "Default";

  return (
    <div className="archive">
      <div className="wrap">
        <div className="filters">
          <div className="filters__search">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search"
              aria-label="Search listings"
            />
          </div>
          <div className="filters__row">
            <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort results">
              {SORTS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="archive-bar">
          <span>
            {results.length} {noun}
            {items.length !== results.length ? ` / ${items.length}` : ""}
          </span>
          {hasFilters && (
            <button
              type="button"
              className="archive-bar__clear"
              onClick={() => {
                setSearch("");
                setSort("Default");
              }}
            >
              Clear filters
            </button>
          )}
        </div>

        {results.length === 0 ? (
          <div className="empty">
            <h3>Nothing matches.</h3>
          </div>
        ) : (
          <div className="grid">
            {results.map((item) => (
              <ListingCard key={item.id} item={item} href={`${basePath}/${item.slug}`} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
