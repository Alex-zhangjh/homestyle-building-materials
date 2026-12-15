import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";

import { brand } from "@/data/site";

const title = "Contact | Foshan Qike Building Materials";
const description =
  "Contact details for Foshan Qike Building Materials: email, phone and showroom address.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-site">
        <p className="eyebrow">Contact</p>
        <h1 className="mt-4 max-w-3xl text-5xl leading-[1.05] md:text-7xl">Where to find us</h1>
        <div className="mt-14 grid gap-px border border-border bg-border md:grid-cols-3">
          <div className="bg-card p-8">
            <Mail className="size-6 text-bronze" strokeWidth={1.5} aria-hidden="true" />
            <h2 className="mt-5 text-2xl">Email</h2>
            <a href={`mailto:${brand.email}`} className="mt-2 block break-all hover:text-bronze">
              {brand.email}
            </a>
          </div>
          <div className="bg-card p-8">
            <Phone className="size-6 text-bronze" strokeWidth={1.5} aria-hidden="true" />
            <h2 className="mt-5 text-2xl">Phone</h2>
            <p className="mt-2">{brand.phone}</p>
          </div>
          <div className="bg-card p-8">
            <MapPin className="size-6 text-bronze" strokeWidth={1.5} aria-hidden="true" />
            <h2 className="mt-5 text-2xl">Showroom</h2>
            <p className="mt-2">{brand.address}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
