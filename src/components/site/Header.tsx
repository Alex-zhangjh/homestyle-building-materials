import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import type { Category } from "@/data/site";
import { Logo } from "./Logo";

const navClass =
  "text-sm font-medium text-foreground/75 transition-colors hover:text-foreground data-[status=active]:text-bronze";

export function Header({ categories }: { categories: Category[] }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="container-site flex h-18 items-center justify-between gap-6 py-3">
        <Link to="/" aria-label="Foshan Qike home">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          <Link to="/" className={navClass} activeOptions={{ exact: true }}>
            Home
          </Link>
          <Link to="/products" className={navClass}>
            Products
          </Link>
          <Link to="/projects" className={navClass}>
            Projects
          </Link>
          <Link to="/about" className={navClass}>
            About
          </Link>
          <Link to="/contact" className={navClass}>
            Contact
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[85vw] max-w-sm overflow-y-auto p-6">
              <SheetTitle className="font-display text-2xl font-normal">Menu</SheetTitle>
              <nav className="mt-6 flex flex-col" aria-label="Mobile">
                {([
                  { to: "/", label: "Home" },
                  { to: "/products", label: "All Products" },
                  { to: "/projects", label: "Projects" },
                  { to: "/about", label: "About" },
                  { to: "/contact", label: "Contact" },
                ] as const).map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className="border-b border-border py-3.5 text-base font-medium"
                  >
                    {l.label}
                  </Link>
                ))}
                <p className="eyebrow mt-8 mb-2">Categories</p>
                {categories.map((c) => (
                  <Link
                    key={c.slug}
                    to="/products/$slug"
                    params={{ slug: c.slug }}
                    onClick={() => setOpen(false)}
                    className="py-2 text-sm text-muted-foreground hover:text-foreground"
                  >
                    {c.name}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
