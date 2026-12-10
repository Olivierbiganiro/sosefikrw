import { createFileRoute, Link } from "@tanstack/react-router";
import { Leaf, Recycle, TrendingUp, Users, Layers } from "lucide-react";
import hero from "@/assets/hero.jpg.asset.json";
import meat from "@/assets/meat.jpg.asset.json";
import livestock from "@/assets/livestock.jpg.asset.json";
import maize from "@/assets/maize.jpg.asset.json";
import soil from "@/assets/soil.jpg.asset.json";
import { CtaBand, meta } from "@/components/site-layout";

export const Route = createFileRoute("/")({
  head: () =>
    meta(
      "SOSEFIK LTD — Sustainable Agriculture & Food Processing",
      "Agribusiness focused on livestock, meat processing and integrated agricultural and food-processing solutions.",
    ),
  component: Index,
});

const activities = [
  { n: "01", t: "Slaughterhouse & Meat Processing", d: "Our existing business focuses on slaughterhouse operations and the supply of meat products, with emphasis on hygiene, quality management and responsible operations.", img: meat.url },
  { n: "02", t: "Livestock Farming", d: "We plan to develop cattle-rearing operations to strengthen livestock production, improve supply reliability and support our meat-processing activities.", img: livestock.url },
  { n: "03", t: "Crop & Fodder Production", d: "Our agricultural expansion includes maize cultivation and animal fodder production to support livestock operations and food processing.", img: hero.url },
  { n: "04", t: "Organic Fertilizer Development", d: "We aim to explore the safe and compliant conversion of suitable organic by-products into fertilizer, supporting responsible resource management and agricultural productivity.", img: soil.url },
  { n: "05", t: "Maize Flour Processing", d: "Our future plans include establishing maize processing facilities to transform agricultural produce into value-added food products.", img: maize.url },
];

const why = [
  { i: Layers, t: "Integrated Business Approach", d: "Connecting livestock, agriculture and food processing." },
  { i: TrendingUp, t: "Value Addition", d: "Transforming agricultural products into higher-value products." },
  { i: Recycle, t: "Responsible Resource Management", d: "Exploring safe and environmentally responsible uses for suitable by-products." },
  { i: Leaf, t: "Sustainable Growth", d: "Building an enterprise with long-term economic and environmental objectives." },
  { i: Users, t: "Local Economic Contribution", d: "Creating opportunities for farmers, suppliers, workers and business partners." },
];

function Index() {
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <img src={hero.url} alt="Cattle grazing beside a maize field at golden hour" fetchPriority="high" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-primary via-primary/80 to-primary/20" />
        <div className="mx-auto max-w-7xl px-5 py-28 md:py-40">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">From Farm to Food. From Waste to Value.</p>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-tight text-primary-foreground md:text-6xl">
            Building a Sustainable Future Through Agriculture and Food Processing
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-primary-foreground/85">
            SOSEFIK LTD is an agribusiness company focused on livestock operations, meat processing and the development of
            integrated agricultural and food-processing solutions. We aim to connect farming, production and responsible
            resource management to create lasting economic and environmental value.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/business" className="rounded-md bg-gold px-6 py-3 font-semibold text-primary hover:bg-gold/90">Discover Our Business</Link>
            <Link to="/partnerships" className="rounded-md border border-primary-foreground/60 px-6 py-3 font-semibold text-primary-foreground hover:bg-primary-foreground/10">Partner With Us</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:grid-cols-2 md:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">Who We Are</p>
          <h2 className="mt-3 text-4xl font-bold text-primary">Growing Beyond Traditional Agriculture</h2>
          <div className="mt-6 space-y-4 text-muted-foreground">
            <p>SOSEFIK LTD is a company operating in the agribusiness sector, with an existing slaughterhouse business and a vision to expand into a more integrated agricultural and food-processing enterprise.</p>
            <p>Our approach is built around connecting different stages of the agricultural value chain, from livestock production and meat processing to crop farming, fertilizer development and food manufacturing.</p>
            <p>We believe that agriculture offers opportunities not only to produce food but also to create jobs, strengthen local industries, improve resource utilization and contribute to economic development.</p>
          </div>
          <Link to="/about" className="mt-8 inline-block rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-primary/90">Learn More About Us</Link>
        </div>
        <img src={livestock.url} alt="Healthy cattle herd" loading="lazy" className="aspect-4/3 w-full rounded-xl object-cover shadow-xl" />
      </section>

      <section className="bg-muted py-24">
        <div className="mx-auto max-w-7xl px-5">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">Our Business Activities</p>
          <h2 className="mt-3 max-w-2xl text-4xl font-bold text-primary">An Integrated Approach to Agriculture and Food Production</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {activities.map((a) => (
              <article key={a.n} className="overflow-hidden rounded-xl bg-card shadow-sm">
                <img src={a.img} alt={a.t} loading="lazy" className="aspect-video w-full object-cover" />
                <div className="p-6">
                  <p className="font-display text-3xl font-bold text-gold">{a.n}</p>
                  <h3 className="mt-2 text-xl font-bold text-primary">{a.t}</h3>
                  <p className="mt-3 text-sm text-muted-foreground">{a.d}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-24 md:grid-cols-2">
        <div className="rounded-xl bg-primary p-10 text-primary-foreground">
          <h2 className="text-3xl font-bold text-gold">Our Vision</h2>
          <p className="mt-4 text-lg">To become a leading integrated agribusiness and food-processing company that contributes to sustainable agriculture, food production and industrial development.</p>
        </div>
        <div className="rounded-xl border-2 border-primary p-10">
          <h2 className="text-3xl font-bold text-primary">Our Mission</h2>
          <p className="mt-4 text-lg">To create value across the agricultural value chain through responsible livestock production, quality processing, agricultural innovation and efficient resource utilization.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24">
        <h2 className="text-4xl font-bold text-primary">Why SOSEFIK LTD?</h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {why.map(({ i: Icon, t, d }) => (
            <div key={t}>
              <Icon className="h-9 w-9 text-gold" />
              <h3 className="mt-4 text-lg font-bold text-primary">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">Our Team</p>
        <h2 className="mt-3 text-3xl font-bold text-primary md:text-4xl">Leadership</h2>
        <div className="mt-8 flex max-w-md items-center gap-6 rounded-xl bg-card p-6 shadow-sm">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-primary font-display text-2xl font-bold text-gold">SC</div>
          <div className="min-w-0">
            <p className="text-xl font-bold text-primary">SEMAVENGE Cyprien</p>
            <p className="text-sm font-semibold uppercase tracking-widest text-gold">Managing Director</p>
            <Link to="/team" className="mt-2 inline-block text-sm font-medium text-primary underline">Meet the team</Link>
          </div>
        </div>
      </section>
      <CtaBand
        title="Let's Build the Future of Agriculture Together."
        text="We welcome partnerships with investors, farmers, suppliers, distributors and institutions interested in developing sustainable agricultural and food-processing businesses."
        label="Become a Partner"
        to="/partnerships"
      />
    </>
  );
}
