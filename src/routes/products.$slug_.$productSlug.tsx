import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { productQuery } from "@/lib/catalog-queries";

export const Route = createFileRoute("/products/$slug_/$productSlug")({
  loader: async ({ params, context }) => {
    const product = await context.queryClient.ensureQueryData(productQuery(params.productSlug));
    if (!product || product.category.slug !== params.slug) throw notFound();
    return { product };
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
    const p = loaderData.product;
    const label = [p.name, p.model].filter(Boolean).join(" ");
    const title = `${label} | Foshan Qike Building Materials`;
    const description =
      p.description ||
      `${label} from the Foshan Qike ${p.category.name.toLowerCase()} range${p.series ? `, ${p.series}` : ""}. Made to order.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProductPage,
  notFoundComponent: ProductNotFound,
  errorComponent: ProductError,
});

function ProductNotFound() {
  const { slug } = Route.useParams();
  return (
    <section className="container-site py-28 text-center">
      <p className="eyebrow">Products</p>
      <h1 className="mt-4 text-5xl">We could not find that product</h1>
      <Button asChild className="mt-8" size="xl">
        <Link to="/products/$slug" params={{ slug }}>
          Back to the category
        </Link>
      </Button>
    </section>
  );
}

function ProductError({ error }: ErrorComponentProps) {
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

function ProductPage() {
  const { product: p } = Route.useLoaderData();
  const [active, setActive] = useState(0);
  const label = [p.name, p.model].filter(Boolean).join(" ");
  const main = p.images[active] ?? p.images[0];
  return (
    <section className="py-10 md:py-16">
      <div className="container-site">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground"
        >
          <Link to="/products" className="hover:text-foreground">
            Products
          </Link>
          <ChevronRight className="size-3.5" aria-hidden="true" />
          <Link
            to="/products/$slug"
            params={{ slug: p.category.slug }}
            className="hover:text-foreground"
          >
            {p.category.name}
          </Link>
          <ChevronRight className="size-3.5" aria-hidden="true" />
          <span className="text-foreground">{p.model ?? p.name}</span>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <div>
            <div className="aspect-[4/3] bg-muted">
              {main ? (
                <img
                  src={main}
                  alt={label}
                  width={1200}
                  height={900}
                  fetchPriority="high"
                  className="size-full object-cover"
                />
              ) : null}
            </div>
            {p.images.length > 1 ? (
              <ul className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-5">
                {p.images.map((src, i) => (
                  <li key={src}>
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      aria-label={`Show image ${i + 1}`}
                      aria-current={i === active}
                      className={`block aspect-[4/3] w-full overflow-hidden border-2 ${
                        i === active ? "border-bronze" : "border-transparent hover:border-border"
                      }`}
                    >
                      <img
                        src={src}
                        alt=""
                        width={1200}
                        height={900}
                        loading="lazy"
                        className="size-full object-cover"
                      />
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <div>
            {p.series ? <p className="eyebrow">{p.series}</p> : null}
            <h1 className="mt-3 text-4xl leading-tight md:text-5xl">{p.name}</h1>
            {p.model ? <p className="mt-3 text-lg text-muted-foreground">Model {p.model}</p> : null}
            {p.description ? (
              <p className="mt-6 leading-relaxed text-muted-foreground">{p.description}</p>
            ) : null}
            {p.specs.length > 0 ? (
              <>
                <h2 className="mt-10 text-2xl">Specifications</h2>
                <dl className="mt-4 divide-y divide-border border-y border-border text-sm">
                  {p.specs.map((s) => (
                    <div key={s.label} className="grid gap-1 py-3.5 sm:grid-cols-[9rem_1fr] sm:gap-6">
                      <dt className="font-semibold">{s.label}</dt>
                      <dd className="leading-relaxed text-muted-foreground">{s.value}</dd>
                    </div>
                  ))}
                </dl>
              </>
            ) : null}
            <Link
              to="/products/$slug"
              params={{ slug: p.category.slug }}
              search={p.series ? { series: p.series } : {}}
              hash="catalogue"
              className="mt-10 inline-flex items-center gap-2 border-b border-foreground pb-1 text-sm font-semibold hover:border-bronze hover:text-bronze"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              {p.series ? `More ${p.series}` : `All ${p.category.name}`}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
