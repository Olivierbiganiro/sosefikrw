import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Bullets, CtaBand, meta } from "@/components/site-layout";
import soil from "@/assets/soil.jpg.asset.json";

export const Route = createFileRoute("/sustainability")({
  head: () => meta("Sustainability — SOSEFIK LTD", "Our circular economy approach across livestock, agriculture and food processing."),
  component: Sustainability,
});

const steps = [
  ["Livestock production", "Raising cattle for meat production."],
  ["Meat processing", "Processing livestock through controlled slaughterhouse operations."],
  ["Responsible by-product management", "Identifying suitable materials for safe treatment and reuse, while disposing of unsuitable materials appropriately."],
  ["Fertilizer development", "Exploring the production of compliant organic fertilizer from approved materials."],
  ["Crop production", "Growing maize and animal fodder."],
  ["Food processing", "Transforming maize into flour and other potential value-added products."],
] as const;

function Sustainability() {
  return (
    <>
      <PageHero eyebrow="Sustainability" title="Creating Value Through Sustainable Agriculture" intro="At SOSEFIK LTD, we believe that agricultural development should combine economic growth with responsible environmental management. Our long-term approach is built around a circular economy model that seeks to improve the utilization of resources across livestock production, agriculture and food processing." />
      <section className="mx-auto max-w-7xl px-5 py-20">
        <h2 className="text-4xl font-bold text-primary">Our Circular Economy Approach</h2>
        <p className="mt-3 text-muted-foreground">Our integrated model aims to connect the following activities:</p>
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map(([t, d], i) => (
            <li key={t} className="relative rounded-xl border-2 border-border bg-card p-8">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary font-display text-lg font-bold text-gold">{i + 1}</span>
              <h3 className="mt-4 text-xl font-bold text-primary">{t}</h3>
              <p className="mt-2 text-muted-foreground">{d}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="bg-muted py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="text-3xl font-bold text-primary">Our Sustainability Priorities</h2>
            <Bullets items={["Reducing avoidable agricultural and processing waste.", "Promoting responsible waste management.", "Supporting local agricultural value chains.", "Encouraging efficient resource utilization.", "Protecting soil and water resources.", "Supporting sustainable livestock and crop production."]} />
          </div>
          <img src={soil.url} alt="Hands holding organic soil with a seedling" loading="lazy" className="aspect-4/3 w-full rounded-xl object-cover shadow-lg" />
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-5 py-20 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">Our philosophy</p>
        <blockquote className="mt-4 font-display text-3xl font-bold text-primary md:text-4xl">“Nothing should go to waste when it can be safely and responsibly transformed into value.”</blockquote>
      </section>
      <CtaBand title="Let's Create Value Together." text="Partner with us on a circular, sustainable agricultural model." label="Discuss a Partnership" to="/partnerships" />
    </>
  );
}
