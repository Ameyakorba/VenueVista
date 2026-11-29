"use client";
import Image from "next/image";
import FadeIn from "./FadeIn";
import { useApp } from "./AppProvider";

const cats = [
  { name: "Wedding", seed: "wedcat", blurb: "Palaces, lawns and beaches" },
  { name: "Corporate", seed: "corpcat", blurb: "Offsites, launches, meets" },
  { name: "Party", seed: "partycat", blurb: "Birthdays and celebrations" },
  { name: "Conference", seed: "confcat", blurb: "Auditoriums and expos" },
];

export default function Categories() {
  const { setFilters, scrollTo } = useApp();
  return (
    <section id="categories" className="mx-auto max-w-7xl px-5 py-24">
      <FadeIn className="mb-12 text-center">
        <h2 className="font-serif text-4xl">Venues for every occasion</h2>
        <p className="mt-3 text-navy/70">Pick a category to start exploring.</p>
      </FadeIn>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {cats.map((c, i) => (
          <FadeIn key={c.name} delay={i * 0.08}>
            <button
              onClick={() => { setFilters({ eventType: c.name }); scrollTo("explorer"); }}
              className="group relative block h-80 w-full overflow-hidden rounded-2xl text-left"
            >
              <Image src={`https://picsum.photos/seed/${c.seed}/600/800`} alt="" fill sizes="(min-width:1024px) 25vw, 50vw"
                className="object-cover transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-linear-to-t from-navy/90 to-transparent" />
              <div className="absolute bottom-5 left-5 text-white">
                <h3 className="font-serif text-2xl">{c.name}</h3>
                <p className="text-sm text-white/80">{c.blurb}</p>
                <span className="mt-2 inline-block text-sm text-gold opacity-0 transition group-hover:opacity-100">Explore →</span>
              </div>
            </button>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}