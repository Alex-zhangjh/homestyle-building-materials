import { Link } from "@tanstack/react-router";

import type { ProductCard as Product } from "@/lib/catalog";

export function ProductCard({ product, categorySlug }: { product: Product; categorySlug: string }) {
  return (
    <Link
      to="/products/$slug/$productSlug"
      params={{ slug: categorySlug, productSlug: product.slug }}
      className="group block"
    >
      <div className="aspect-[4/3] overflow-hidden bg-muted">
        {product.image ? (
          <img
            src={product.image}
            alt={[product.name, product.model].filter(Boolean).join(" ")}
            width={1200}
            height={900}
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : null}
      </div>
      {product.model ? <p className="eyebrow mt-4">{product.model}</p> : null}
      <h3 className="mt-1.5 text-xl leading-snug group-hover:text-bronze">{product.name}</h3>
    </Link>
  );
}
