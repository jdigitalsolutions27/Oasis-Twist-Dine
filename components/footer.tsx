import Link from "next/link";

import { navLinks, siteConfig } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-12 sm:px-8 lg:px-12">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <p className="font-serif text-3xl text-foreground">Oasis Twist Dine</p>
          <p className="mt-4 max-w-md text-sm leading-7 text-muted">
            A sanctuary of flavor and elegance. Fine dining, chef&apos;s tasting
            menus, private celebrations, and immersive evenings in Tacloban City.
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-accent-soft">
            Explore
          </p>
          <div className="mt-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-muted transition hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-accent-soft">
            Contact
          </p>
          <div className="mt-4 space-y-3 text-sm text-muted">
            <p>{siteConfig.address}</p>
            <p>{siteConfig.phone}</p>
            <p>{siteConfig.email}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
