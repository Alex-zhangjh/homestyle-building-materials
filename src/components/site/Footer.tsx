import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";

import { brand, type Category } from "@/data/site";

export function Footer({ categories }: { categories: Category[] }) {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-site grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <p className="font-display text-3xl">{brand.fullName}</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-primary-foreground/70">
            {brand.tagline}.
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bronze-soft">
            Products
          </p>
          <ul className="mt-4 space-y-2.5 text-sm text-primary-foreground/80">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link
                  to="/products/$slug"
                  params={{ slug: c.slug }}
                  className="hover:text-primary-foreground"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bronze-soft">
            Company
          </p>
          <ul className="mt-4 space-y-2.5 text-sm text-primary-foreground/80">
            <li>
              <Link to="/products" className="hover:text-primary-foreground">
                All products
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-primary-foreground">
                About us
              </Link>
            </li>
            <li>
              <Link to="/projects" className="hover:text-primary-foreground">
                Projects
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-primary-foreground">
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bronze-soft">
            Contact
          </p>
          <ul className="mt-4 space-y-3 text-sm text-primary-foreground/80">
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <a href={`mailto:${brand.email}`} className="break-all hover:text-primary-foreground">
                {brand.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span>{brand.phone}</span>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span>{brand.address}</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <div className="container-site py-6 text-xs text-primary-foreground/60">
          © {new Date().getFullYear()} {brand.fullName}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
