import Link from "next/link";
import type { AnyListing } from "@/lib/types";
import { formatPrice } from "@/lib/inventory";
import { sourceOwnerLabels } from "@/lib/categories";
import { ItemPlaceholder } from "@/components/ItemPlaceholder";
import { ItemGallery } from "@/components/ItemGallery";
import { AddToRequestButton } from "@/components/AddToRequestButton";
import { ShareButton } from "@/components/ShareButton";
import { TapeLabel } from "@/components/TapeLabel";
import { JsonLd } from "@/components/JsonLd";

export interface SpecRow {
  label: string;
  value: string;
}

/** Display fallback for a schema field a listing has not filled in yet. */
export function spec(value: string | number | null | undefined): string {
  if (value == null || value === "") return "On inquiry";
  return String(value);
}

/**
 * Detail page body for a wardrobe, car, or location listing. Mirrors the
 * props item page (price box, spec table, add to request) with the world's
 * own spec rows passed in by its route.
 */
export function ListingDetail({
  item,
  world,
  browseHref,
  browseLabel,
  specRows,
  baseUrl,
}: {
  item: AnyListing;
  world: string;
  browseHref: string;
  browseLabel: string;
  specRows: SpecRow[];
  baseUrl: string;
}) {
  const productLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: item.title,
    description: item.description,
    category: item.category,
    sku: item.id,
    ...(item.images.length > 0 ? { image: item.images } : {}),
    ...(item.price_day != null
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "CAD",
            price: item.price_day,
            availability: "https://schema.org/LimitedAvailability",
            businessFunction: "http://purl.org/goodrelations/v1#LeaseOut",
            url: `${baseUrl}/${item.slug}`,
          },
        }
      : {}),
  };

  const rows: SpecRow[] = [
    { label: "Listing ID", value: item.id.toUpperCase() },
    ...specRows,
    { label: "Source / owner", value: sourceOwnerLabels[item.source_owner] ?? item.source_owner },
    { label: "Condition", value: spec(item.condition) },
  ];

  return (
    <div className="item">
      <JsonLd data={productLd} />
      <div className="wrap">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href={browseHref}>{browseLabel}</Link>
          {" / "}
          <span>{world}</span>
          {" / "}
          <span>{item.id.toUpperCase()}</span>
        </nav>

        <div className="item__top">
          <div className="item__media">
            {item.images.length > 0 ? (
              <ItemGallery images={item.images} title={item.title} />
            ) : (
              <ItemPlaceholder item={item} />
            )}
          </div>

          <div>
            <TapeLabel className="item__cat" rotate={-2}>
              {item.category}
            </TapeLabel>
            <h1 className="item__title">{item.title}</h1>
            <p className="item__desc">{item.description}</p>

            <div className="price-box">
              <div className="price-box__item">
                <span className="price-box__k">Day rate</span>
                <span className="price-box__v">{formatPrice(item.price_day)}</span>
              </div>
              <div className="price-box__item">
                <span className="price-box__k">Week rate</span>
                <span className="price-box__v">{formatPrice(item.price_week)}</span>
              </div>
              <div className="price-box__item">
                <span className="price-box__k">Replacement value</span>
                <span className="price-box__v">{formatPrice(item.replacement_value)}</span>
              </div>
            </div>

            <p className="item__avail">
              Availability is not guaranteed live. {item.availability_note}
            </p>

            <div className="item__actions">
              <AddToRequestButton itemId={item.id} variant="full" />
              <ShareButton label="Share this listing" />
            </div>

            <table className="spec">
              <tbody>
                {rows.map((r) => (
                  <tr key={r.label}>
                    <th>{r.label}</th>
                    <td>{r.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="tag-row">
              {item.tags.map((t) => (
                <TapeLabel key={t}>{t}</TapeLabel>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
