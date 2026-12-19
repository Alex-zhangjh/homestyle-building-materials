import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, DraftingCompass, Factory, PackageCheck, Ruler } from "lucide-react";

import heroVilla from "@/assets/hero-villa.jpg.asset.json";
import projectResidence from "@/assets/project-residence.jpg.asset.json";
import { CategoryCard } from "@/components/site/CategoryCard";
import { Button } from "@/components/ui/button";
import { useCategories } from "@/hooks/use-categories";

const title = "Foshan Qike Building Materials | Doors, Windows, Tiles & Sunrooms";
const description =
  "Entry doors, interior doors, aluminium windows, porcelain tiles and sunrooms, made to order and supplied together for homes and building projects.";

export const Route = createFileRoute("/")({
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
  component: Index,
});

const strengths = [
  {
    icon: Ruler,
    title: "Made to your sizes",
    text: "Doors, windows and sunrooms are produced to the openings and drawings of your project.",
  },
  {
    icon: PackageCheck,
    title: "One supplier, five categories",
    text: "Combine doors, windows, tiles and sunrooms in one order and one shipment.",
  },
  {
    icon: DraftingCompass,
    title: "Drawings before production",
    text: "You confirm shop drawings, finishes and hardware before anything is made.",
  },
  {
    icon: Factory,
    title: "Packed for export",
    text: "Protective packing and clear labelling per opening, ready for container loading.",
  },
];

const steps = [
  { title: "Share your plans", text: "Plans, a window schedule or a list of what the building needs." },
  { title: "Confirm the drawings", text: "Options are proposed, then shop drawings are prepared for approval." },
  { title: "Production", text: "Your order is made to the confirmed drawings and finishes." },
  { title: "Packing and shipping", text: "Goods are packed, loaded and shipped to your port." },
];

function Index() {
  const categories = useCategories();
  const [first, ...rest] = categories;
  return (
    <>
      <section className="relative isolate overflow-hidden bg-primary text-primary-foreground">
        <img
          src={heroVilla.url}
          alt="Modern stone villa at dusk with a bronze pivot entrance door, aluminium windows and a glass sunroom"
          fetchPriority="high"
          className="absolute inset-0 -z-10 size-full object-cover"
        />
        <div className="scrim absolute inset-0 -z-10" />
        <div className="container-site flex min-h-[78vh] flex-col justify-end pb-16 pt-40 md:min-h-[86vh] md:pb-24">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-bronze-soft">
            Doors · Windows · Tiles · Sunrooms
          </p>
          <h1 className="mt-5 max-w-4xl text-5xl leading-[1.02] sm:text-6xl md:text-7xl lg:text-8xl">
            Everything that opens, covers and frames a home.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-primary-foreground/85 md:text-lg">
            Entry doors, interior doors, aluminium windows, tiles and sunrooms, made to order and
            supplied together for homes and building projects.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild variant="accent" size="xl">
              <Link to="/products">
                Explore Products <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="onDark" size="xl">
              <Link to="/projects">View Projects</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">Product range</p>
              <h2 className="mt-4 max-w-2xl text-4xl leading-tight md:text-6xl">
                Five categories, one coordinated order
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-sm font-semibold text-bronze hover:underline"
            >
              View all products <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {first ? (
              <CategoryCard
                category={first}
                className="md:row-span-2"
                ratio="aspect-[4/3] md:aspect-auto md:h-full"
              />
            ) : null}
            {rest.map((c) => (
              <CategoryCard key={c.slug} category={c} ratio="aspect-[4/3] md:aspect-[16/9]" />
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card py-20 md:py-28">
        <div className="container-site grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="eyebrow">Why work with us</p>
            <h2 className="mt-4 text-4xl leading-tight md:text-5xl">
              Built around your drawings, not a catalogue
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">
              Whether you are fitting out one villa or a whole development, each order is planned
              opening by opening so that everything arrives ready to install.
            </p>
            <Button asChild className="mt-8" size="xl">
              <Link to="/about">About Foshan Qike</Link>
            </Button>
          </div>
          <div className="grid gap-px bg-border sm:grid-cols-2">
            {strengths.map((s) => (
              <div key={s.title} className="bg-card p-7">
                <s.icon className="size-7 text-bronze" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-5 text-2xl">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-site">
          <p className="eyebrow">How it works</p>
          <h2 className="mt-4 max-w-2xl text-4xl leading-tight md:text-5xl">
            From drawings to delivery
          </h2>
          <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="border-t border-foreground pt-6">
                <span className="font-display text-5xl text-bronze">0{i + 1}</span>
                <h3 className="mt-4 text-2xl">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-primary text-primary-foreground">
        <img
          src={projectResidence.url}
          alt="Hillside development of modern villas with dark aluminium windows"
          loading="lazy"
          className="absolute inset-0 -z-10 size-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-primary/65" />
        <div className="container-site py-24 md:py-32">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-bronze-soft">
            Projects
          </p>
          <h2 className="mt-4 max-w-3xl text-4xl leading-tight md:text-6xl">
            Supplying homeowners, builders, developers and distributors
          </h2>
          <p className="mt-5 max-w-xl leading-relaxed text-primary-foreground/85">
            See how our doors, windows, tiles and sunrooms come together in finished homes,
            apartments and commercial spaces.
          </p>
          <Button asChild variant="accent" size="xl" className="mt-9">
            <Link to="/projects">View projects</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
