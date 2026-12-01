"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandStamp } from "./BrandStamp";

const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@r-ent.co";

export function SiteFooter() {
  const pathname = usePathname();
  if (pathname === "/access") return null;

  return (
    <footer className="site-footer">
      <div className="site-footer__grid">
        <div className="site-footer__brand">
          <BrandStamp size={120} className="site-footer__stamp" />
          <p className="site-footer__line">
            Props, wardrobe, cars and locations for film, events and culture.
            Rent it. Source it. Or hire the department and we produce it.
            Vancouver, BC.
          </p>
          <p className="site-footer__op">Operated by RADER ENT - Vancouver, BC, Canada</p>
        </div>

        <nav className="site-footer__col" aria-label="Platform">
          <h4>Platform</h4>
          <Link href="/archive">Browse archive</Link>
          <Link href="/request">Request rental</Link>
          <Link href="/consult">Request consult</Link>
          <Link href="/source">Source something</Link>
        </nav>

        <nav className="site-footer__col" aria-label="R-ENT.CO">
          <h4>R-ENT.CO</h4>
          <Link href="/about">About</Link>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </nav>
      </div>

      <div className="site-footer__base">
        <span>&copy; {new Date().getFullYear()} RaderENT</span>
      </div>
    </footer>
  );
}
