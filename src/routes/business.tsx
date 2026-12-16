import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Bullets, CtaBand, meta } from "@/components/site-layout";
import { PhotoGallery, type GalleryPhoto } from "@/components/photo-gallery";
import meat from "@/assets/slaughterhouse-team.jpg.asset.json";
import staffWhite from "@/assets/slaughterhouse-staff-white-uniforms.jpg.asset.json";
import staffBlue from "@/assets/slaughterhouse-staff-blue-uniforms.jpg.asset.json";
import livestock from "@/assets/livestock.jpg.asset.json";
import hero from "@/assets/hero.jpg.asset.json";
import soil from "@/assets/soil.jpg.asset.json";
import maize from "@/assets/maize.jpg.asset.json";

export const Route = createFileRoute("/business")({
  head: () => meta("Our Business — SOSEFIK LTD", "Slaughterhouse, livestock, crop and fodder, organic fertilizer and maize flour activities."),
  component: Business,
});

const sections = [
  { k: "A", t: "Slaughterhouse & Meat Processing", img: meat.url, p: ["Our current business foundation is slaughterhouse operations.", "We focus on providing meat products through organized slaughterhouse operations while prioritizing hygiene, food safety, proper handling and responsible waste management.", "Our future development aims to strengthen operational capacity, improve efficiency and establish stronger relationships with livestock suppliers and meat buyers."], lead: "", b: [] as string[] },
  { k: "B", t: "Livestock Farming", img: livestock.url, p: ["Livestock farming is an important part of our planned integrated business model.", "We intend to develop cattle-rearing operations that can support our meat-processing business while creating additional opportunities in livestock production."], lead: "Our approach will emphasize:", b: ["Proper livestock management.", "Animal health and veterinary care.", "Quality animal nutrition.", "Sustainable cattle production.", "Reliable livestock supply."] },
  { k: "C", t: "Crop & Fodder Production", img: hero.url, p: ["Agriculture will play a central role in supporting our livestock and food-processing operations.", "Our planned agricultural activities include maize cultivation for food processing and fodder production for livestock nutrition."], lead: "Key areas of focus:", b: ["Maize production.", "Animal fodder cultivation.", "Soil management.", "Efficient water utilization.", "Agricultural productivity and quality improvement."] },
  { k: "D", t: "Organic Fertilizer Development", img: soil.url, p: ["SOSEFIK LTD aims to explore opportunities in organic fertilizer production through responsible management and treatment of suitable organic by-products.", "Our objective is to investigate how approved organic materials can be safely processed into useful agricultural inputs."], lead: "This initiative will prioritize:", b: ["Environmental protection.", "Proper waste collection and handling.", "Safe processing methods.", "Product quality testing.", "Compliance with applicable environmental and agricultural regulations."] },
  { k: "E", t: "Maize Flour Processing", img: maize.url, p: ["Our future expansion includes the development of a maize flour processing facility.", "The objective is to add value to locally produced maize by transforming raw agricultural produce into processed food products for households, retailers, wholesalers and institutional buyers."], lead: "Planned areas of operation:", b: ["Maize sourcing.", "Grain cleaning and preparation.", "Milling and processing.", "Quality control.", "Packaging and distribution."] },
];

const slaughterhousePhotos: GalleryPhoto[] = [
  {
    src: meat.url,
    alt: "Slaughterhouse and meat processing team",
    title: "Slaughterhouse & Meat Processing team",
  },
  {
    src: staffWhite.url,
    alt: "Slaughterhouse staff in white uniforms",
    title: "Our staff in white uniforms",
  },
  {
    src: staffBlue.url,
    alt: "Slaughterhouse staff in blue uniforms",
    title: "Our staff in blue uniforms",
  },
];

function Business() {
  return (
    <>
      <PageHero eyebrow="Our Business" title="Our Business Activities" intro="SOSEFIK LTD is developing a business model that connects several complementary activities within the agricultural and food-processing sectors." />
      <div className="mx-auto max-w-7xl space-y-24 px-5 py-20">
        {sections.map((s, i) => (
          <section key={s.k} className="grid gap-10 md:grid-cols-2 md:items-center">
            {i === 0 ? (
              <PhotoGallery photos={slaughterhousePhotos} />
            ) : (
              <img src={s.img} alt={s.t} width={1024} height={768} loading="lazy" className={`aspect-4/3 w-full rounded-xl object-cover shadow-lg ${i % 2 ? "md:order-2" : ""}`} />
            )}
            <div>
              <p className="font-display text-5xl font-bold text-gold">{s.k}</p>
              <h2 className="mt-2 text-3xl font-bold text-primary">{s.t}</h2>
              <div className="mt-4 space-y-3 text-muted-foreground">{s.p.map((x) => <p key={x}>{x}</p>)}</div>
              {s.lead && <p className="mt-5 font-semibold text-primary">{s.lead}</p>}
              {s.b.length > 0 && <Bullets items={s.b} />}
            </div>
          </section>
        ))}
      </div>
      <CtaBand title="Let's Create Value Together." text="Explore partnership and investment opportunities across our value chain." label="Discuss a Partnership" to="/partnerships" />
    </>
  );
}
