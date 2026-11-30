export type SourceOwner =
  | "RaderENT"
  | "VPC"
  | "VPE"
  | "partner_vendor"
  | "sourced_to_order";

export interface InventoryItem {
  id: string;
  title: string;
  slug: string;
  description: string;
  category: string;
  tags: string[];
  era: string;
  /** Day rate in CAD. null = priced on inquiry / flexible deal. */
  price_day: number | null;
  /** Week rate in CAD. null = priced on inquiry. */
  price_week: number | null;
  /** Replacement value in CAD — used for the rental agreement, not a sale price. */
  replacement_value: number | null;
  dimensions: string;
  source_owner: SourceOwner;
  location: string;
  condition: string;
  availability_note: string;
  /**
   * Image paths under /public — drop files in public/inventory and reference
   * them here, e.g. ["/inventory/rc-002-1.jpg"]. Empty = render the generated
   * archive-scan placeholder.
   */
  images: string[];
  /** Optional hand-picked related item ids. Falls back to tag/category overlap. */
  related_items?: string[];
  /** Surface on the home page. */
  featured?: boolean;
}

/**
 * The three listing worlds added alongside the props archive. Each extends
 * the shared InventoryItem shape with its own fields, so cards, pricing, and
 * the inquiry cart work the same way for every world.
 *
 * `draft: true` marks a schema-only example entry in a data file. Drafts are
 * filtered out in lib/listings.ts and never reach a public page.
 */
export interface WardrobeItem extends InventoryItem {
  kind: "wardrobe";
  /** Available sizes, e.g. ["S", "M", "L"] or ["38", "40"]. Empty = unlisted. */
  sizes: string[];
  /** How many matching pieces are on the rail. null = unlisted. */
  quantity: number | null;
  /** Style descriptor, alongside `era`, e.g. "evening", "uniform", "street". */
  style: string;
  /** Cleaning terms for the rental, e.g. who cleans and any cleaning fee note. */
  cleaning_note: string;
  draft?: boolean;
}

export interface CarItem extends InventoryItem {
  kind: "car";
  /** Model year. null = unlisted. */
  year: number | null;
  make: string;
  model: string;
  colour: string;
  /** "running", "static", or "both". Empty string = unlisted. */
  running: "running" | "static" | "both" | "";
  /** Driver terms, e.g. owner drives, renter drives, driver supplied. */
  driver_note: string;
  /** Delivery and pickup terms for the vehicle. */
  delivery_note: string;
  draft?: boolean;
}

export interface LocationItem extends InventoryItem {
  kind: "location";
  /** Neighbourhood or area, kept general for public listings. */
  neighbourhood: string;
  /** Standing or seated capacity. null = unlisted. */
  capacity: number | null;
  /** Access and load in notes. */
  access_note: string;
  /** Power supply notes. */
  power_note: string;
  /** Parking notes. */
  parking_note: string;
  /** Hours the space can be used. */
  hours_note: string;
  /** Restrictions, e.g. noise, occupancy, or use limits. */
  restrictions_note: string;
  draft?: boolean;
}

/** Any listing from any of the four worlds, props included. */
export type AnyListing = InventoryItem | WardrobeItem | CarItem | LocationItem;

export type InquiryKind = "rental" | "consult" | "sourcing";

export interface InquiryPayload {
  kind: InquiryKind;
  fields: Record<string, string>;
  selected_items?: { id: string; title: string }[];
  attachments?: { name: string; size: number }[];
  submitted_at: string;
  /** Honeypot value — populated only by bots; a filled value is discarded. */
  hp?: string;
}
