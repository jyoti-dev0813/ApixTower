import Link from "next/link";
import { CONTACT, NAV } from "@/data/content";

export function Footer({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <footer className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex h-8 items-center justify-between bg-ink/80 px-4 text-[10px] uppercase tracking-[0.18em] text-mist">
        <span>Fictional brand</span>
        <span>Designed & Developed by SHIVONIX</span>
      </footer>
    );
  }

  return (
    <footer className="border-t border-white/10 bg-ink">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:px-10">
        <div>
          <p className="display text-3xl text-paper">APEX MOTORS</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-mist">
            A fictional electric hypercar brand created for the SHIVONIX portfolio. Nothing on this site is an offer, a certified test, or a production vehicle.
          </p>
        </div>
        <div>
          <p className="kicker">Visit</p>
          <ul className="mt-4 space-y-2 text-sm text-silver">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="kicker">Studio</p>
          <p className="mt-4 text-sm leading-relaxed text-silver">
            {CONTACT.studio}
            <br />
            {CONTACT.district}
            <br />
            {CONTACT.email}
            <br />
            {CONTACT.phone}
          </p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-5 py-5 text-xs uppercase tracking-[0.18em] text-mist md:flex-row md:items-center md:justify-between md:px-10">
          <span>APEX MOTORS is fictional</span>
          <span>Designed & Developed by SHIVONIX</span>
        </div>
      </div>
    </footer>
  );
}
