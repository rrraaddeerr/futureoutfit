import Link from "next/link";

/**
 * Zero-listing entry for a world. Image first, the category name, one short
 * line, and the request action. Nothing else.
 */
export function WorldEmpty({
  world,
  image,
}: {
  world: string;
  image: string;
}) {
  return (
    <section className="world-empty">
      <div className="wrap">
        <div className="world-empty__media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt="" />
        </div>
        <h1 className="world-empty__title">{world}</h1>
        <p className="world-empty__line">Nothing listed yet.</p>
        <Link href="/request" className="btn btn--accent">
          Request
        </Link>
      </div>
    </section>
  );
}
