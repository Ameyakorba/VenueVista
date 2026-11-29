"use client";
import { useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SearchX } from "lucide-react";
import { venues, EVENT_TYPES } from "@/data/venues";
import { useApp, MAX_BUDGET } from "./AppProvider";
import VenueCard, { inr } from "./VenueCard";

const cities = [...new Set(venues.map((v) => v.city))];

export default function Explorer() {
  const { filters, setFilters, resetFilters } = useApp();
  const { eventType, city, guests, maxBudget, sortBy } = filters;

  const results = useMemo(() => {
    const list = venues
      .filter((v) => !eventType || v.types.includes(eventType))
      .filter((v) => !city || v.city === city)
      .filter((v) => !guests || (guests >= v.minGuests && guests <= v.maxGuests))
      .filter((v) => v.pricePerDay <= maxBudget);
    const sorters: Record<string, (a: typeof list[0], b: typeof list[0]) => number> = {
      rating: (a, b) => b.rating - a.rating,
      priceAsc: (a, b) => a.pricePerDay - b.pricePerDay,
      priceDesc: (a, b) => b.pricePerDay - a.pricePerDay,
      capacity: (a, b) => b.maxGuests - a.maxGuests,
    };
    return list.sort(sorters[sortBy]);
  }, [eventType, city, guests, maxBudget, sortBy]);

  const chip = (active: boolean) =>
    `rounded-full border px-4 py-1.5 text-sm transition ${active ? "border-navy bg-navy text-white" : "border-navy/20 hover:border-gold"}`;
  const input = "w-full rounded-lg border border-navy/20 bg-white px-3 py-2.5 text-sm";

  return (
    <section id="explorer" className="mx-auto max-w-7xl scroll-mt-16 px-5 py-24">
      <div className="mb-10 text-center">
        <h2 className="font-serif text-4xl">Explore all venues</h2>
        <p className="mt-3 text-navy/70">Filter by event, city, guests and budget.</p>
      </div>

      <div className="mb-10 space-y-6 rounded-2xl bg-white p-6 shadow-sm">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Event type">
          <button className={chip(!eventType)} onClick={() => setFilters({ eventType: "" })}>All</button>
          {EVENT_TYPES.map((t) => (
            <button key={t} className={chip(eventType === t)} onClick={() => setFilters({ eventType: t })}>{t}</button>
          ))}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <label className="text-sm">City
            <select className={`${input} mt-1`} value={city} onChange={(e) => setFilters({ city: e.target.value })}>
              <option value="">All cities</option>
              {cities.map((c) => <option key={c}>{c}</option>)}
            </select>
          </label>
          <label className="text-sm">Guests
            <input type="number" min={0} placeholder="Any" className={`${input} mt-1`} value={guests || ""}
              onChange={(e) => setFilters({ guests: Number(e.target.value) || 0 })} />
          </label>
          <label className="text-sm">Max budget: <strong>{inr(maxBudget)}</strong>
            <input type="range" min={50000} max={MAX_BUDGET} step={10000} value={maxBudget}
              onChange={(e) => setFilters({ maxBudget: Number(e.target.value) })} className="mt-3 w-full accent-[#C9A24B]" />
          </label>
          <label className="text-sm">Sort by
            <select className={`${input} mt-1`} value={sortBy} onChange={(e) => setFilters({ sortBy: e.target.value })}>
              <option value="rating">Top rated</option>
              <option value="priceAsc">Price: low to high</option>
              <option value="priceDesc">Price: high to low</option>
              <option value="capacity">Largest capacity</option>
            </select>
          </label>
        </div>

        <div className="flex items-center justify-between text-sm">
          <p aria-live="polite"><strong>{results.length}</strong> venue{results.length !== 1 && "s"} found</p>
          <button onClick={resetFilters} className="font-semibold text-gold hover:underline">Clear filters</button>
        </div>
      </div>

      <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {results.map((v) => (
            <motion.div key={v.id} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.3 }}>
              <VenueCard venue={v} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {results.length === 0 && (
        <div className="py-20 text-center text-navy/60">
          <SearchX className="mx-auto mb-3" size={40} />
          <p className="font-serif text-2xl text-navy">No venues match your filters</p>
          <p className="mt-1">Try widening your budget or guest count.</p>
          <button onClick={resetFilters} className="mt-5 rounded-full bg-navy px-6 py-2.5 text-white">Reset filters</button>
        </div>
      )}
    </section>
  );
}