import { createFileRoute } from "@tanstack/react-router";
import { Banknote, Sprout, Store, Wrench } from "lucide-react";
import { PageHero, Bullets, CtaBand, meta } from "@/components/site-layout";

export const Route = createFileRoute("/partnerships")({
  head: () => meta("Partnerships & Investment — SOSEFIK LTD", "Investment, agricultural, commercial and technical partnership opportunities with SOSEFIK LTD."),
  component: Partnerships,
});

const opps = [
  { i: Banknote, t: "Investment Partnerships", d: "Collaborate with us in financing infrastructure, equipment, production facilities and business expansion." },
  { i: Sprout, t: "Agricultural Partnerships", d: "Work with us in crop production, livestock farming, fodder supply and agricultural development." },
  { i: Store, t: "Commercial Partnerships", d: "Connect with us as a supplier, distributor, wholesaler, retailer or institutional buyer." },
  { i: Wrench, t: "Technical Partnerships", d: "Collaborate with us in food processing, veterinary services, agricultural technology, quality assurance and environmental management." },
];

function Partnerships() {
  return (
    <>
      <PageHero eyebrow="Partnerships & Investment" title="Partner With SOSEFIK LTD" intro="SOSEFIK LTD is working towards developing an integrated agribusiness enterprise with opportunities across livestock production, meat processing, crop farming, fertilizer development and food manufacturing." />
      <section className="mx-auto max-w-7xl px-5 py-20">
        <p className="max-w-3xl text-lg text-muted-foreground">We recognize that sustainable business expansion requires strategic partnerships, technical expertise, investment and strong market relationships. We welcome engagement with organizations and individuals who share our ambition to develop productive and sustainable agricultural businesses.</p>
        <h2 className="mt-14 text-4xl font-bold text-primary">Partnership Opportunities</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {opps.map(({ i: Icon, t, d }) => (
            <div key={t} className="rounded-xl bg-card p-8 shadow-sm">
              <Icon className="h-9 w-9 text-gold" />
              <h3 className="mt-4 text-xl font-bold text-primary">{t}</h3>
              <p className="mt-2 text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-primary py-20 text-primary-foreground">
        <div className="mx-auto max-w-7xl px-5">
          <h2 className="text-3xl font-bold text-gold">Investment Areas</h2>
          <div className="grid md:grid-cols-2">
            <Bullets items={["Livestock and cattle production.", "Slaughterhouse modernization.", "Agricultural land development."]} />
            <Bullets items={["Organic fertilizer processing.", "Maize milling and food manufacturing.", "Storage, transportation and distribution."]} />
          </div>
        </div>
      </section>
      <CtaBand title="Let's Create Value Together." text="If you are interested in investing, supplying, distributing or collaborating with SOSEFIK LTD, we would be pleased to hear from you." label="Discuss a Partnership" to="/contact" />
    </>
  );
}
