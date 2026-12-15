import { createFileRoute, Link } from "@tanstack/react-router";

import factory from "@/assets/factory.jpg.asset.json";
import { Button } from "@/components/ui/button";

const title = "About | Foshan Qike Building Materials";
const description =
  "Foshan Qike supplies made-to-order entry doors, interior doors, aluminium windows, tiles and sunrooms, planned around the drawings of each home or project.";

export const Route = createFileRoute("/about")({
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
  component: AboutPage,
});

const values = [
  {
    title: "Made to order",
    text: "Every door, window and sunroom is produced for a specific opening, in the finish and hardware you choose.",
  },
  {
    title: "Checked before it leaves",
    text: "Sizes, finishes and hardware are checked against the confirmed drawings before packing.",
  },
  {
    title: "One point of contact",
    text: "One team coordinates all categories, so details such as colours and handles match across the order.",
  },
];

const customers = [
  { title: "Homeowners", text: "Complete doors, windows and finishes for a new house or renovation." },
  { title: "Builders and contractors", text: "Scheduled supply to drawings for residential and commercial work." },
  { title: "Developers", text: "Consistent specifications across multi-unit projects." },
  { title: "Distributors", text: "Product ranges and packing suited to local resale." },
];

function AboutPage() {
  return (
    <>
      <section className="py-16 md:py-24">
        <div className="container-site">
          <p className="eyebrow">About us</p>
          <h1 className="mt-4 max-w-4xl text-5xl leading-[1.05] md:text-7xl">
            A single source for the parts of a building people touch every day
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Foshan Qike brings entry doors, interior doors, aluminium windows, tiles and sunrooms
            together, so a home or project can be specified, ordered and shipped as one.
          </p>
        </div>
      </section>

      <section className="container-site">
        <img
          src={factory.url}
          alt="Door and window workshop with aluminium profiles and finished door leaves"
          fetchPriority="high"
          className="aspect-[16/9] w-full object-cover md:aspect-[21/9]"
        />
      </section>

      <section className="py-20 md:py-28">
        <div className="container-site grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow">How we work</p>
            <h2 className="mt-4 text-4xl leading-tight md:text-5xl">
              Careful planning before anything is made
            </h2>
          </div>
          <ul className="divide-y divide-border border-y border-border">
            {values.map((v) => (
              <li key={v.title} className="grid gap-2 py-7 sm:grid-cols-[14rem_1fr] sm:gap-8">
                <h3 className="text-2xl">{v.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-primary py-20 text-primary-foreground md:py-28">
        <div className="container-site">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-bronze-soft">
            Who we supply
          </p>
          <h2 className="mt-4 max-w-2xl text-4xl leading-tight md:text-5xl">
            From a single home to a full development
          </h2>
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {customers.map((c) => (
              <div key={c.title} className="border-t border-primary-foreground/30 pt-6">
                <h3 className="text-2xl">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-primary-foreground/75">{c.text}</p>
              </div>
            ))}
          </div>
          <Button asChild variant="accent" size="xl" className="mt-12">
            <Link to="/products">Explore products</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
