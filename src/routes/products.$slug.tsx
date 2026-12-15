import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowRight, ChevronRight } from "lucide-react";

import { CategoryCard } from "@/components/site/CategoryCard";
import { Button } from "@/components/ui/button";
import { categories, getCategory } from "@/data/site";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const category = getCategory(params.slug);
    if (!category) throw notFound();
    return { category };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Product not found | Foshan Qike Building Materials" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const c = loaderData.category;
    const title = `${c.name} | Foshan Qike Building Materials`;
    return {
      meta: [
        { title },
        { name: "description", content: c.description },
        { property: "og:title", content: title },
        { property: "og:description", content: c.description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: CategoryPage,
  notFoundComponent: CategoryNotFound,
  errorComponent: CategoryError,
});

function CategoryNotFound() {
  return (
    <section className="container-site py-28 text-center">
      <p className="eyebrow">Products</p>
      <h1 className="mt-4 text-5xl">We could not find that product category</h1>
      <Button asChild className="mt-8" size="xl">
        <Link to="/products">View all products</Link>
      </Button>
    </section>
  );
}

function CategoryError({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <section className="container-site py-28 text-center">
      <h1 className="text-5xl">This page did not load</h1>
      <Button asChild className="mt-8" size="xl">
        <Link to="/products">Back to products</Link>
      </Button>
    </section>
  );
}

function CategoryPage() {
  const { category: c } = Route.useLoaderData();
  const others = categories.filter((o) => o.slug !== c.slug);
  return (
    <>
      <section className="border-b border-border">
        <div className="container-site grid items-stretch gap-10 py-10 md:py-16 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col justify-center">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Link to="/" className="hover:text-foreground">
                Home
              </Link>
              <ChevronRight className="size-3.5" aria-hidden="true" />
              <Link to="/products" className="hover:text-foreground">
                Products
              </Link>
              <ChevronRight className="size-3.5" aria-hidden="true" />
              <span className="text-foreground">{c.name}</span>
            </nav>
            <p className="eyebrow mt-10">{c.tagline}</p>
            <h1 className="mt-4 text-6xl leading-none md:text-7xl">{c.name}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              {c.description}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild variant="accent" size="xl">
                <a href="#specifications">
                  Specifications <ArrowRight aria-hidden="true" />
                </a>
              </Button>
              <Button asChild variant="outline" size="xl">
                <Link to="/projects">See it in projects</Link>
              </Button>
            </div>
          </div>
          <img
            src={c.image}
            alt={c.imageAlt}
            fetchPriority="high"
            className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-full lg:min-h-[32rem]"
          />
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="container-site">
          <p className="eyebrow">Highlights</p>
          <div className="mt-8 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
            {c.features.map((f, i) => (
              <div key={f.title} className="bg-background py-8 sm:px-7 sm:first:pl-0">
                <span className="font-display text-4xl text-bronze">0{i + 1}</span>
                <h2 className="mt-4 text-2xl">{f.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card py-20 md:py-24">
        <div className="container-site grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="eyebrow">Product lines</p>
            <h2 className="mt-4 text-4xl md:text-5xl">Types we supply</h2>
            <ul className="mt-8 divide-y divide-border border-y border-border">
              {c.series.map((s) => (
                <li key={s.name} className="py-5">
                  <h3 className="text-2xl">{s.name}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <div id="specifications" className="scroll-mt-28">
            <p className="eyebrow">Specifications</p>
            <h2 className="mt-4 text-4xl md:text-5xl">Available options</h2>
            <dl className="mt-8 divide-y divide-border border-y border-border text-sm">
              {c.specs.map((s) => (
                <div key={s.label} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
                  <dt className="font-semibold">{s.label}</dt>
                  <dd className="leading-relaxed text-muted-foreground">{s.value}</dd>
                </div>
              ))}
            </dl>
            <p className="eyebrow mt-10">Typical applications</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {c.applications.map((a) => (
                <li key={a} className="border border-border px-3.5 py-1.5 text-sm">
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="container-site">
          <p className="eyebrow">More from Foshan Qike</p>
          <h2 className="mt-4 text-4xl md:text-5xl">Other categories</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => (
              <CategoryCard key={o.slug} category={o} ratio="aspect-[4/5]" />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
