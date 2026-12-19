import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowRight, ChevronRight } from "lucide-react";

import { CategoryCard } from "@/components/site/CategoryCard";
import { ProductCard } from "@/components/site/ProductCard";
import { Button } from "@/components/ui/button";
import { PAGE_SIZE, type ProductList } from "@/lib/catalog";
import { categoriesQuery, productsQuery } from "@/lib/catalog-queries";

export const Route = createFileRoute("/products/$slug")({
  validateSearch: (s: Record<string, unknown>): { series?: string; page?: number } => {
    const series = s["series"];
    const page = Number(s["page"]);
    return {
      ...(typeof series === "string" && series ? { series } : {}),
      ...(Number.isInteger(page) && page > 1 ? { page } : {}),
    };
  },
  loaderDeps: ({ search }) => ({ series: search.series ?? "", page: search.page ?? 1 }),
  loader: async ({ params, context, deps }) => {
    const categories = await context.queryClient.ensureQueryData(categoriesQuery());
    const category = categories.find((c) => c.slug === params.slug);
    if (!category) throw notFound();
    const empty: ProductList = { products: [], total: 0, series: [] };
    const list = category.id
      ? await context.queryClient.ensureQueryData(
          productsQuery({
            categoryId: category.id,
            page: deps.page,
            ...(deps.series ? { series: deps.series } : {}),
          }),
        )
      : empty;
    return {
      category,
      list,
      others: categories.filter((o) => o.slug !== category.slug),
      series: deps.series,
      page: deps.page,
    };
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
  const { category: c, list, others, series, page } = Route.useLoaderData();
  const pages = Math.max(1, Math.ceil(list.total / PAGE_SIZE));
  const allCount = list.series.reduce((n, s) => n + s.count, 0);
  const searchFor = (seriesName: string, p: number) => ({
    ...(seriesName ? { series: seriesName } : {}),
    ...(p > 1 ? { page: p } : {}),
  });
  const chip = (active: boolean) =>
    `inline-flex items-center gap-2 border px-3.5 py-1.5 text-sm transition-colors ${
      active
        ? "border-primary bg-primary text-primary-foreground"
        : "border-border hover:border-bronze hover:text-bronze"
    }`;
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
                <a href={list.series.length > 0 ? "#catalogue" : "#specifications"}>
                  {list.series.length > 0 ? "Browse models" : "Specifications"} <ArrowRight aria-hidden="true" />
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
            width={1200}
            height={900}
            className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-full lg:min-h-[32rem]"
          />
        </div>
      </section>

      {list.series.length > 0 ? (
        <section id="catalogue" className="scroll-mt-24 border-b border-border py-16 md:py-20">
          <div className="container-site">
            <p className="eyebrow">Catalogue</p>
            <h2 className="mt-4 text-4xl md:text-5xl">
              {series || `All ${c.name.toLowerCase()}`}
              <span className="ml-3 align-middle text-base text-muted-foreground">
                {list.total} {list.total === 1 ? "model" : "models"}
              </span>
            </h2>
            <ul className="mt-8 flex flex-wrap gap-2">
              <li>
                <Link
                  to="/products/$slug"
                  params={{ slug: c.slug }}
                  search={{}}
                  hash="catalogue"
                  className={chip(!series)}
                >
                  All <span className="opacity-60">{allCount}</span>
                </Link>
              </li>
              {list.series.map((s) => (
                <li key={s.name}>
                  <Link
                    to="/products/$slug"
                    params={{ slug: c.slug }}
                    search={searchFor(s.name, 1)}
                    hash="catalogue"
                    className={chip(series === s.name)}
                  >
                    {s.name} <span className="opacity-60">{s.count}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {list.products.map((p) => (
                <ProductCard key={p.id} product={p} categorySlug={c.slug} />
              ))}
            </div>
            {pages > 1 ? (
              <nav aria-label="Pages" className="mt-12 flex items-center justify-between gap-4">
                {page > 1 ? (
                  <Button asChild variant="outline">
                    <Link
                      to="/products/$slug"
                      params={{ slug: c.slug }}
                      search={searchFor(series, page - 1)}
                      hash="catalogue"
                    >
                      Previous
                    </Link>
                  </Button>
                ) : (
                  <span />
                )}
                <p className="text-sm text-muted-foreground">
                  Page {page} of {pages}
                </p>
                {page < pages ? (
                  <Button asChild variant="outline">
                    <Link
                      to="/products/$slug"
                      params={{ slug: c.slug }}
                      search={searchFor(series, page + 1)}
                      hash="catalogue"
                    >
                      Next
                    </Link>
                  </Button>
                ) : (
                  <span />
                )}
              </nav>
            ) : null}
          </div>
        </section>
      ) : null}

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
