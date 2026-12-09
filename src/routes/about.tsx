import { createFileRoute } from "@tanstack/react-router";
import { PageHero, CtaBand, meta } from "@/components/site-layout";
import livestock from "@/assets/livestock.jpg.asset.json";

export const Route = createFileRoute("/about")({
  head: () => meta("About Us — SOSEFIK LTD", "Company overview, vision, mission and core values of SOSEFIK LTD."),
  component: About,
});

const values = [
  ["Quality", "We believe quality should guide every stage of our business operations."],
  ["Integrity", "We are committed to transparency, accountability and responsible business practices."],
  ["Sustainability", "We promote responsible production and efficient use of available resources."],
  ["Innovation", "We seek practical solutions that improve agricultural productivity and business performance."],
  ["Partnership", "We value collaboration with farmers, suppliers, customers, investors and institutions."],
  ["Growth", "We pursue continuous improvement and sustainable business expansion."],
] as const;

function About() {
  return (
    <>
      <PageHero eyebrow="About Us" title="About SOSEFIK LTD" />
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-2">
        <div className="space-y-4 text-muted-foreground">
          <h2 className="text-3xl font-bold text-primary">Company Overview</h2>
          <p>SOSEFIK LTD is an agribusiness company established with the ambition of contributing to the development of livestock production, food processing and sustainable agriculture.</p>
          <p>The company currently operates in the slaughterhouse sector and is working towards expanding its operations into complementary agricultural activities.</p>
          <p>Our long-term business strategy is based on developing an integrated value chain that connects livestock farming, meat processing, crop production, organic fertilizer development and maize flour manufacturing.</p>
          <p>By connecting these activities, SOSEFIK LTD seeks to improve operational efficiency, create additional revenue streams, reduce avoidable resource losses and strengthen its position in the agricultural sector.</p>
        </div>
        <img src={livestock.url} alt="Cattle on the farm" className="aspect-4/3 w-full rounded-xl object-cover shadow-xl" />
      </section>
      <section className="mx-auto grid max-w-7xl gap-6 px-5 pb-20 md:grid-cols-2">
        <div className="rounded-xl bg-primary p-10 text-primary-foreground">
          <h2 className="text-3xl font-bold text-gold">Our Vision</h2>
          <p className="mt-4 text-lg">To become a recognized and sustainable agribusiness company delivering value-added agricultural and food products.</p>
        </div>
        <div className="rounded-xl border-2 border-primary p-10">
          <h2 className="text-3xl font-bold text-primary">Our Mission</h2>
          <p className="mt-4 text-lg">To integrate livestock production, agricultural activities and food processing through innovation, responsible management and strategic partnerships.</p>
        </div>
      </section>
      <section className="bg-muted py-20">
        <div className="mx-auto max-w-7xl px-5">
          <h2 className="text-4xl font-bold text-primary">Our Core Values</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map(([t, d], i) => (
              <div key={t} className="rounded-xl bg-card p-8">
                <p className="font-display text-3xl font-bold text-gold">{i + 1}</p>
                <h3 className="mt-2 text-xl font-bold text-primary">{t}</h3>
                <p className="mt-2 text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title="Let's Create Value Together." text="Talk to us about partnerships, supply and investment." label="Contact Us" to="/contact" />
    </>
  );
}
