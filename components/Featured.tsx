import FadeIn from "./FadeIn";
import VenueCard from "./VenueCard";
import { venues } from "@/data/venues";

export default function Featured() {
  const top = [...venues].sort((a, b) => b.rating - a.rating).slice(0, 3);
  return (
    <section id="featured" className="bg-navy py-24 text-white">
      <div className="mx-auto max-w-7xl px-5">
        <FadeIn className="mb-12 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-gold">Handpicked</p>
          <h2 className="mt-2 font-serif text-4xl">Featured venues</h2>
        </FadeIn>
        <div className="grid gap-6 text-navy md:grid-cols-3">
          {top.map((v, i) => <FadeIn key={v.id} delay={i * 0.1}><VenueCard venue={v} /></FadeIn>)}
        </div>
      </div>
    </section>
  );
}