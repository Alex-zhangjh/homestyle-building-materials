import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { useCategories } from "@/hooks/use-categories";

const title = "Products | Foshan Qike Building Materials";
const description =
  "Browse entry doors, interior doors, aluminium windows, porcelain tiles and sunrooms from Foshan Qike, all made to order.";

export const Route = createFileRoute("/products/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  const categories = useCategories();
  return (
    <>
      <section className="border-b border-border py-16 md:py-24">
        <div className="container-site">
          <p className="eyebrow">Products</p>
          <h1 className="mt-4 max-w-3xl text-5xl leading-[1.05] md:text-7xl">
            Doors, windows, tiles and sunrooms
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Product categories that can be ordered separately or combined into a single
            shipment for your home or project.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-site space-y-20 md:space-y-28">
          {categories.map((c, i) => (
            <article key={c.slug} className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
              <Link
                to="/products/$slug"
                params={{ slug: c.slug }}
                className={`group block overflow-hidden ${i % 2 === 1 ? "md:order-2" : ""}`}
              >
                <img
                  src={c.image}
                  alt={c.imageAlt}
                  loading={i === 0 ? "eager" : "lazy"}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </Link>
              <div>
                <p className="font-display text-5xl text-bronze">0{i + 1}</p>
                <h2 className="mt-3 text-4xl md:text-5xl">{c.name}</h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">{c.description}</p>
                <ul className="mt-6 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
                  {c.series.map((s) => (
                    <li key={s.name} className="flex items-center gap-2.5">
                      <span className="size-1.5 shrink-0 rounded-full bg-bronze" />
                      {s.name}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/products/$slug"
                  params={{ slug: c.slug }}
                  className="mt-8 inline-flex items-center gap-2 border-b border-foreground pb-1 text-sm font-semibold hover:border-bronze hover:text-bronze"
                >
                  View {c.name} <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
