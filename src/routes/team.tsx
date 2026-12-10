import { createFileRoute } from "@tanstack/react-router";
import { PageHero, CtaBand, meta } from "@/components/site-layout";

export const Route = createFileRoute("/team")({
  head: () => meta("Our Team — SOSEFIK LTD", "Meet the leadership team behind SOSEFIK LTD."),
  component: Team,
});

const team = [{ name: "SEMAVENGE Cyprien", role: "Managing Director" }];

function initials(name: string) {
  return name.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase();
}

function Team() {
  return (
    <>
      <PageHero eyebrow="Our Team" title="The People Behind SOSEFIK LTD" intro="Our leadership brings commitment, integrity and a long-term vision to building an integrated agribusiness." />
      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((m) => (
            <article key={m.name} className="rounded-xl bg-card p-8 text-center shadow-sm">
              <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-primary font-display text-3xl font-bold text-gold">
                {initials(m.name)}
              </div>
              <h2 className="mt-6 text-2xl font-bold text-primary">{m.name}</h2>
              <p className="mt-1 text-sm font-semibold uppercase tracking-widest text-gold">{m.role}</p>
            </article>
          ))}
        </div>
      </section>
      <CtaBand title="Work With Our Team" text="Reach out to discuss supply, partnerships or investment opportunities." label="Contact Us" to="/contact" />
    </>
  );
}
