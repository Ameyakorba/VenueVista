import { Check } from "lucide-react";
import FadeIn from "./FadeIn";

const tiers = [
  { name: "Essential", price: "₹75,000+", note: "per day", pitch: "Intimate gatherings and team events", feats: ["Up to 120 guests", "Basic decor and sound", "Parking", "Venue coordinator"], hot: false },
  { name: "Premium", price: "₹2,00,000+", note: "per day", pitch: "Weddings and large corporate events", feats: ["Up to 500 guests", "In-house catering", "Stage, lighting and AV", "Bridal or green room", "Valet parking"], hot: true },
  { name: "Luxury", price: "₹4,00,000+", note: "per day", pitch: "Palaces, beachfronts and signature venues", feats: ["800+ guests", "Full-service planning", "Premium decor and florals", "Guest accommodation", "Dedicated event manager"], hot: false },
];

export default function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-7xl px-5 py-24">
      <FadeIn className="mb-12 text-center">
        <h2 className="font-serif text-4xl">Transparent pricing bands</h2>
        <p className="mt-3 text-navy/70">Indicative starting prices. Final quotes depend on date, season and services.</p>
      </FadeIn>
      <div className="grid items-stretch gap-6 md:grid-cols-3">
        {tiers.map((t, i) => (
          <FadeIn key={t.name} delay={i * 0.1} className="h-full">
            <div className={`flex h-full flex-col rounded-3xl p-8 ${t.hot ? "scale-100 bg-navy text-white shadow-2xl md:scale-105" : "bg-white shadow-sm"}`}>
              {t.hot && <span className="mb-3 w-fit rounded-full bg-gold px-3 py-1 text-xs font-semibold text-navy">Most popular</span>}
              <h3 className="font-serif text-2xl">{t.name}</h3>
              <p className={`mt-1 text-sm ${t.hot ? "text-white/70" : "text-navy/60"}`}>{t.pitch}</p>
              <p className="mt-6 font-serif text-4xl">{t.price}<span className="text-base opacity-60"> {t.note}</span></p>
              <ul className="my-6 flex-1 space-y-3 text-sm">
                {t.feats.map((f) => <li key={f} className="flex items-center gap-2"><Check size={16} className="text-gold" /> {f}</li>)}
              </ul>
              <a href="#enquiry" className={`rounded-full py-3 text-center font-semibold ${t.hot ? "bg-gold text-navy" : "bg-navy text-white"}`}>Get a quote</a>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}