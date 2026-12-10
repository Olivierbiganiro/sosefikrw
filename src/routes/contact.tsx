import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero, meta } from "@/components/site-layout";

export const Route = createFileRoute("/contact")({
  head: () => meta("Contact Us — SOSEFIK LTD", "Get in touch with SOSEFIK LTD about supply, partnerships and investment."),
  component: Contact,
});

const categories = ["General inquiries", "Meat products and supply", "Agricultural partnerships", "Investment opportunities", "Supplier inquiries", "Distribution opportunities"];
const field = "mt-1 w-full rounded-md border border-input bg-card px-3 py-2 outline-hidden focus:ring-2 focus:ring-ring";

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <PageHero eyebrow="Contact Us" title="Get in Touch With SOSEFIK LTD" intro="We believe strong business relationships begin with communication. Whether you are a customer, supplier, investor, farmer, distributor or potential partner, we welcome your inquiries." />
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-[1fr_2fr]">
        <div>
          <h2 className="text-2xl font-bold text-primary">Contact Information</h2>
          <dl className="mt-6 space-y-4">
            {[["Company", "SOSEFIK LTD"], ["Location", "Kinyinya, Gasabo District, Kigali, Rwanda"], ["Telephone", "0788 352 622"], ["Email", "info@sosefik.rw"]].map(([k, v]) => (
              <div key={k}><dt className="text-sm font-semibold uppercase tracking-widest text-gold">{k}</dt><dd className="mt-1">{v}</dd></div>
            ))}
          </dl>
        </div>
        {sent ? (
          <div className="rounded-xl bg-card p-10 shadow-sm">
            <h2 className="text-2xl font-bold text-primary">Thank you for your inquiry.</h2>
            <p className="mt-3 text-muted-foreground">We will get back to you as soon as possible.</p>
          </div>
        ) : (
          <form className="grid gap-5 rounded-xl bg-card p-8 shadow-sm sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            <label className="text-sm font-medium">Full Name<input required name="name" className={field} /></label>
            <label className="text-sm font-medium">Company / Organization<input name="company" className={field} /></label>
            <label className="text-sm font-medium">Email Address<input required type="email" name="email" className={field} /></label>
            <label className="text-sm font-medium">Telephone Number<input type="tel" name="phone" className={field} /></label>
            <label className="text-sm font-medium">Inquiry Category
              <select name="category" className={field}>{categories.map((c) => <option key={c}>{c}</option>)}</select>
            </label>
            <label className="text-sm font-medium">Subject<input required name="subject" className={field} /></label>
            <label className="text-sm font-medium sm:col-span-2">Message<textarea required name="message" rows={6} className={field} /></label>
            <button type="submit" className="justify-self-start rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-primary/90">Send Inquiry</button>
          </form>
        )}
      </section>
    </>
  );
}
