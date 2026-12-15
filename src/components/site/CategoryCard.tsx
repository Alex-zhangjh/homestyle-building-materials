import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import type { Category } from "@/data/site";

export function CategoryCard({
  category,
  className = "",
  ratio = "aspect-[4/3]",
}: {
  category: Category;
  className?: string;
  ratio?: string;
}) {
  return (
    <Link
      to="/products/$slug"
      params={{ slug: category.slug }}
      className={`group relative block overflow-hidden bg-primary ${ratio} ${className}`}
    >
      <img
        src={category.image}
        alt={category.imageAlt}
        loading="lazy"
        className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="scrim absolute inset-0" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-primary-foreground md:p-8">
        <div className="min-w-0">
          <h3 className="text-3xl md:text-4xl">{category.name}</h3>
          <p className="mt-1 text-sm text-primary-foreground/80">{category.short}</p>
        </div>
        <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-primary-foreground/50 transition-colors group-hover:bg-accent group-hover:border-accent">
          <ArrowUpRight className="size-5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
