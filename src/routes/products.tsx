import { createFileRoute } from "@tanstack/react-router";
import { PageHero, CtaBand, meta } from "@/components/site-layout";
import meat from "@/assets/meat.jpg.asset.json";
import soil from "@/assets/soil.jpg.asset.json";
import hero from "@/assets/hero.jpg.asset.json";
import maize from "@/assets/maize.jpg.asset.json";

export const Route = createFileRoute("/products")({
  head: () => meta("Our Products — SOSEFIK LTD", "Meat products, organic fertilizer, maize and maize flour from SOSEFIK LTD."),
  component: Products,
});

const products = [
  { t: "Meat Products", d: "Meat products from our slaughterhouse operations, with emphasis on hygiene, proper handling and quality standards.", s: "Existing business activity", live: true, img: meat.url },
  { t: "Organic Fertilizer", d: "A planned agricultural product developed from suitable treated organic materials, subject to testing and regulatory approval.", s: "Planned product", live: false, img: soil.url },
  { t: "Maize & Agricultural Produce", d: "Agricultural produce from our planned crop production activities.", s: "Planned product", live: false, img: hero.url },
  { t: "Maize Flour", d: "Processed maize flour intended for household, retail and institutional markets.", s: "Planned product", live: false, img: maize.url },
];

function Products() {
  return (
    <>
      <PageHero eyebrow="Products" title="Our Products & Solutions" intro="SOSEFIK LTD aims to serve the agricultural and food markets through quality-oriented production, processing and distribution. Our product portfolio will develop alongside the company's operational expansion." />
      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-20 md:grid-cols-2">
        {products.map((p) => (
          <article key={p.t} className="overflow-hidden rounded-xl bg-card shadow-sm">
            <img src={p.img} alt={p.t} className="aspect-video w-full object-cover" />
            <div className="p-8">
              <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${p.live ? "bg-primary text-primary-foreground" : "bg-accent text-accent-foreground"}`}>{p.s}</span>
              <h2 className="mt-4 text-2xl font-bold text-primary">{p.t}</h2>
              <p className="mt-3 text-muted-foreground">{p.d}</p>
            </div>
          </article>
        ))}
      </section>
      <p className="mx-auto max-w-3xl px-5 pb-20 text-center text-muted-foreground">Product availability, specifications, packaging and distribution details will be communicated as each production activity becomes operational.</p>
      <CtaBand title="Interested in meat supply?" text="Get in touch to discuss products and supply arrangements." label="Contact Us" to="/contact" />
    </>
  );
}
