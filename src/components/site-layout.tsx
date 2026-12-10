import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/sosefik-logo.jpg.asset.json";

export const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/business", label: "Our Business" },
  { to: "/products", label: "Products" },
  { to: "/sustainability", label: "Sustainability" },
  { to: "/partnerships", label: "Partnerships" },
  { to: "/team", label: "Team" },
  { to: "/contact", label: "Contact" },
] as const;

export const businessAreas = [
  "Slaughterhouse & Meat Processing",
  "Livestock Farming",
  "Crop & Fodder Production",
  "Organic Fertilizer Development",
  "Maize Flour Processing",
];

function Brand() {
  return (
    <Link to="/" className="flex items-center gap-3">
      <img src={logo.url} alt="SOSEFIK LTD logo" className="h-11 w-auto rounded-md bg-card" />
      <span className="font-display text-xl font-bold text-primary">SOSEFIK LTD</span>
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3">
        <Brand />
        <nav className="hidden items-center gap-0 md:flex">
          {navItems.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="rounded-md px-2 py-2 text-sm font-medium text-foreground/80 lg:px-3 transition-colors hover:text-primary"
              activeProps={{ className: "text-primary underline decoration-gold decoration-2 underline-offset-8" }}
              activeOptions={{ exact: true }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <button
          className="rounded-md p-2 text-primary md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-border px-5 py-3 md:hidden">
          {navItems.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="block py-2 font-medium text-foreground">
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-bold">SOSEFIK LTD</p>
          <p className="mt-2 font-display text-gold">From Farm to Food. From Waste to Value.</p>
          <p className="mt-4 text-sm text-primary-foreground/75">
            Building an integrated agricultural and food-processing business through livestock production, meat
            processing, crop farming and sustainable resource management.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-gold">Quick Links</p>
          <ul className="mt-4 space-y-2 text-sm">
            {navItems.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="text-primary-foreground/80 hover:text-gold">
                  {n.label === "About" ? "About Us" : n.label === "Contact" ? "Contact Us" : n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-gold">Our Business Areas</p>
          <ul className="mt-4 space-y-2 text-sm text-primary-foreground/80">
            {businessAreas.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15 py-5 text-center text-xs text-primary-foreground/60">
        © 2026 SOSEFIK LTD. All Rights Reserved.
      </div>
    </footer>
  );
}

export function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-5 py-20 md:py-24">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-bold md:text-6xl">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-lg text-primary-foreground/80">{intro}</p>}
      </div>
    </section>
  );
}

export function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 space-y-2">
      {items.map((i) => (
        <li key={i} className="flex gap-3">
          <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gold" />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

export function CtaBand({ title, text, label, to }: { title: string; text: string; label: string; to: "/contact" | "/partnerships" }) {
  return (
    <section className="bg-gold">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-16 md:flex-row md:items-center">
        <div>
          <h2 className="text-3xl font-bold text-primary md:text-4xl">{title}</h2>
          <p className="mt-3 max-w-2xl text-primary/80">{text}</p>
        </div>
        <Link to={to} className="shrink-0 rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-primary/90">
          {label}
        </Link>
      </div>
    </section>
  );
}

export function meta(title: string, description: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
