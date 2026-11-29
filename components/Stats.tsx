"use client";
import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { Star } from "lucide-react";
import FadeIn from "./FadeIn";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.8, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>{n.toLocaleString("en-IN")}{suffix}</span>;
}

const stats = [[500, "+", "Venues listed"], [12000, "+", "Events hosted"], [25, "+", "Cities covered"], [98, "%", "Happy clients"]] as const;
const reviews = [
  { name: "Priya and Rahul", role: "Wedding, Goa", text: "Compared three beach venues in ten minutes and had a reply the same day. Our wedding was perfect." },
  { name: "Anil Mehta", role: "Head of Ops, TechNova", text: "We planned our annual offsite across two cities without a single phone call. Seamless." },
  { name: "Sneha Kapoor", role: "Birthday, Delhi", text: "The filters made it easy to find a venue within budget. Loved the heritage courtyard." },
];

export default function Stats() {
  return (
    <section id="stats" className="bg-navy py-24 text-white">
      <div className="mx-auto max-w-7xl px-5">
        <div className="grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
          {stats.map(([n, s, l]) => (
            <div key={l}>
              <p className="font-serif text-4xl text-gold sm:text-5xl"><Counter to={n} suffix={s} /></p>
              <p className="mt-2 text-sm text-white/70">{l}</p>
            </div>
          ))}
        </div>
        <div className="mt-20 grid gap-6 md:grid-cols-3">
          {reviews.map((r, i) => (
            <FadeIn key={r.name} delay={i * 0.1}>
              <figure className="h-full rounded-2xl bg-white/5 p-6">
                <div className="mb-3 flex gap-1">{Array.from({ length: 5 }).map((_, k) => <Star key={k} size={16} className="fill-gold text-gold" />)}</div>
                <blockquote className="text-white/90">{r.text}</blockquote>
                <figcaption className="mt-4 text-sm"><strong>{r.name}</strong><span className="text-white/60"> · {r.role}</span></figcaption>
              </figure>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}