"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { useState } from "react";
import { useApp } from "./AppProvider";
import { EVENT_TYPES } from "@/data/venues";

export default function Hero() {
  const { setFilters, scrollTo } = useApp();
  const [type, setType] = useState("");
  const [city, setCity] = useState("");
  const [guests, setGuests] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setFilters({ eventType: type, city, guests: Number(guests) || 0 });
    scrollTo("explorer");
  };

  const field = "w-full rounded-lg border border-gray-200 bg-white px-3 py-3 text-sm text-navy";

  return (
    <section className="relative flex min-h-screen items-center justify-center text-white">
      <Image src="https://picsum.photos/seed/herovenue/1920/1080" alt="" fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-linear-to-b from-navy/80 via-navy/60 to-navy/90" />
      <div className="relative z-10 mx-auto max-w-4xl px-5 pt-24 text-center">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-4 text-sm uppercase tracking-[0.3em] text-gold">
          Weddings · Corporate · Celebrations
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.7 }}
          className="font-serif text-4xl leading-tight sm:text-6xl">
          Find the venue where your <span className="text-gold">moments</span> come alive
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mx-auto mt-5 max-w-xl text-white/80">
          Discover, compare and enquire about handpicked venues across India in minutes.
        </motion.p>

        <motion.form onSubmit={submit} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}
          className="mt-10 grid gap-3 rounded-2xl bg-white/95 p-4 shadow-2xl sm:grid-cols-2 lg:grid-cols-4">
          <select aria-label="Event type" className={field} value={type} onChange={(e) => setType(e.target.value)}>
            <option value="">Any event</option>
            {EVENT_TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
          <select aria-label="City" className={field} value={city} onChange={(e) => setCity(e.target.value)}>
            <option value="">Any city</option>
            {["Mumbai", "Pune", "Goa", "Delhi"].map((c) => <option key={c}>{c}</option>)}
          </select>
          <input aria-label="Guests" type="number" min={1} placeholder="Guests" className={field} value={guests} onChange={(e) => setGuests(e.target.value)} />
          <button className="flex items-center justify-center gap-2 rounded-lg bg-navy px-4 py-3 font-semibold text-white hover:bg-navy/90">
            <Search size={18} /> Search
          </button>
        </motion.form>
      </div>
    </section>
  );
}