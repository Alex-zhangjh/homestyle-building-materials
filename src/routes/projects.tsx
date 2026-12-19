import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import cases from "@/data/project-cases.json";
import { projects } from "@/data/site";
import { useCategories } from "@/hooks/use-categories";

const title = "Projects | Foshan Qike Building Materials";
const description =
  "See Foshan Qike entry doors, interior doors, aluminium windows, tiles and sunrooms in villas, apartments, hotels and commercial spaces.";

export const Route = createFileRoute("/projects")({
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
  component: ProjectsPage,
});

function ProjectsPage() {
  const categories = useCategories();
  return (
    <>
      <section className="border-b border-border py-16 md:py-24">
        <div className="container-site">
          <p className="eyebrow">Projects</p>
          <h1 className="mt-4 max-w-3xl text-5xl leading-[1.05] md:text-7xl">
            Our products in finished spaces
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Villas, apartments, hotels and terraces where doors, windows, tiles and sunrooms work
            together.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-site">
          <p className="eyebrow">Completed work</p>
          <h2 className="mt-4 text-4xl md:text-5xl">Sunroom, pavilion and corridor projects</h2>
          <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {cases.map((c, i) => (
              <li key={c.image}>
                <img
                  src={c.image}
                  alt={c.title}
                  width={1200}
                  height={900}
                  loading={i < 3 ? "eager" : "lazy"}
                  className="aspect-[4/3] w-full object-cover"
                />
                <p className="eyebrow mt-4">{c.location}</p>
                <h3 className="mt-1.5 text-2xl leading-snug">{c.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{c.type}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-border py-16 md:py-24">
        <div className="container-site grid gap-x-8 gap-y-16 md:grid-cols-2">
          {projects.map((p, i) => (
            <article key={p.title} className={i === 0 ? "md:col-span-2" : ""}>
              <div className="overflow-hidden">
                <img
                  src={p.image}
                  alt={p.imageAlt}
                  loading="lazy"
                  className={`w-full object-cover ${i === 0 ? "aspect-[4/3] md:aspect-[21/9]" : "aspect-[4/3]"}`}
                />
              </div>
              <p className="eyebrow mt-6">{p.type}</p>
              <h2 className="mt-2 text-3xl md:text-4xl">{p.title}</h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">{p.text}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {p.products.map((name) => {
                  const c = categories.find((x) => x.name === name);
                  return c ? (
                    <li key={name}>
                      <Link
                        to="/products/$slug"
                        params={{ slug: c.slug }}
                        className="inline-block border border-border px-3.5 py-1.5 text-sm transition-colors hover:border-bronze hover:text-bronze"
                      >
                        {name}
                      </Link>
                    </li>
                  ) : null;
                })}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-primary py-20 text-primary-foreground">
        <div className="container-site flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <h2 className="max-w-2xl text-4xl leading-tight md:text-5xl">
            Explore the products behind these spaces
          </h2>
          <Link
            to="/products"
            className="inline-flex h-12 shrink-0 items-center gap-2 rounded-md bg-accent px-7 text-sm font-medium tracking-wide text-accent-foreground hover:bg-accent/90"
          >
            View products <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
