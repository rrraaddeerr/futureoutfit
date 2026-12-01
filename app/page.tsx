import Link from "next/link";
import { ItemCard } from "@/components/ItemCard";
import { TapeLabel } from "@/components/TapeLabel";
import { getFeaturedItems } from "@/lib/inventory";
import { worldImages } from "@/lib/listings";

const FEATURED_CATEGORIES = [
  { label: "Seating", q: "category=Seating" },
  { label: "Signage", q: "category=Signage" },
  { label: "Tables", q: "category=Tables" },
  { label: "Cases & Carts", q: "category=Cases+%26+Carts" },
  { label: "Storage", q: "category=Storage" },
  { label: "Hospitality", q: "category=Hospitality" },
  { label: "Lighting", q: "category=Lighting" },
  { label: "Staging", q: "category=Staging" },
  { label: "Vintage", q: "tags=Vintage" },
  { label: "Institutional", q: "tags=Institutional" },
  { label: "Retail", q: "tags=Retail" },
  { label: "Office", q: "tags=Office" },
];

// Pulled from the home featured rail by Rader (2026-11-30): the "Bad Liquor"
// bar bottle and the podium lectern. They stay in the archive and in
// data/inventory.json; they just do not feature on the home page.
const FEATURED_EXCLUDED = ["vpc-116394", "vpc-208203"];

export default function HomePage() {
  const featured = getFeaturedItems(50)
    .filter((item) => !FEATURED_EXCLUDED.includes(item.id))
    .slice(0, 6);
  const worldTiles = [
    { label: "Props", href: "/archive", image: worldImages.props },
    { label: "Wardrobe", href: "/wardrobe", image: worldImages.wardrobe },
    { label: "Cars", href: "/cars", image: worldImages.cars },
    { label: "Locations", href: "/locations", image: worldImages.locations },
  ];

  return (
    <>
      <section className="hero--image">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={worldImages.cars} alt="" />
        <span className="hero__wordmark">R-ENT.CO</span>
      </section>

      <section className="blurb">
        <div className="wrap">
          <p className="blurb__text">
            Props, wardrobe, cars and locations for film, events and culture.
            Rent it. Source it. Or hire the department and we produce it.
            Vancouver, BC.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="world-grid">
            {worldTiles.map((w) => (
              <Link key={w.label} href={w.href} className="world-tile">
                <span className="world-tile__media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={w.image} alt="" loading="lazy" />
                </span>
                <span className="world-tile__label">{w.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="wrap">
          <SectionHead
            tape="From the archive"
            title="Featured objects"
            note="A manually verified subset of the inventory. Availability is confirmed by hand: never a live count, never a checkout."
            action={{ href: "/archive", label: "Browse all" }}
          />
          <div className="grid">
            {featured.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead
            tape="Categories"
            title="Search by function or by world"
            note="Filed under practical event categories and cross-tagged with the cultural vocabulary you actually search in."
          />
          <div className="cat-grid">
            {FEATURED_CATEGORIES.map((c) => (
              <Link key={c.label} href={`/archive?${c.q}`} className="cat-tile">
                <span className="cat-tile__label">{c.label}</span>
                <span className="cat-tile__arrow" aria-hidden="true">
                  &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="wrap">
          <div className="dual dual--three">
            <div className="dual__card">
              <TapeLabel rotate={2}>Consult</TapeLabel>
              <h3>Need direction, not just objects?</h3>
              <p>
                Request a consult for a direct line to Rader: sourcing,
                creative problem-solving, and project direction for the builds
                that don&apos;t fit a catalogue.
              </p>
              <Link href="/consult" className="btn btn--accent">
                Request consult
              </Link>
            </div>
            <div className="dual__card">
              <TapeLabel rotate={-2}>Source</TapeLabel>
              <h3>Need something that isn&apos;t listed?</h3>
              <p>
                Send the impossible request. If it exists, we work the network
                to find it. If it doesn&apos;t, we figure out how to build it.
              </p>
              <Link href="/source" className="btn btn--ghost">
                Source something
              </Link>
            </div>
            <div className="dual__card">
              <TapeLabel rotate={2}>Produce</TapeLabel>
              <p>Make it, find it, do it, staff it.</p>
              <Link href="/consult" className="btn btn--ghost">
                Request production
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function SectionHead({
  tape,
  title,
  note,
  action,
}: {
  tape: string;
  title: string;
  note?: string;
  action?: { href: string; label: string };
}) {
  return (
    <div className="section-head">
      <div>
        <TapeLabel className="section-head__tape">{tape}</TapeLabel>
        <h2 className="section-head__title">{title}</h2>
        {note && <p className="section-head__note">{note}</p>}
      </div>
      {action && (
        <Link href={action.href} className="section-head__action">
          {action.label} &rarr;
        </Link>
      )}
    </div>
  );
}
