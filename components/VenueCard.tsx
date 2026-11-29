"use client";
import Image from "next/image";
import { Star, Users, MapPin } from "lucide-react";
import type { Venue } from "@/data/venues";
import { useApp } from "./AppProvider";

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

export default function VenueCard({ venue }: { venue: Venue }) {
  const { openVenue, compare, toggleCompare } = useApp();
  const checked = compare.includes(venue.id);
  const full = compare.length >= 3 && !checked;

  return (
    <article className="group overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <button onClick={() => openVenue(venue)} className="relative block h-56 w-full overflow-hidden" aria-label={`View ${venue.name}`}>
        <Image src={venue.images[0]} alt={venue.name} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
          className="object-cover transition duration-700 group-hover:scale-105" />
        <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold">
          <Star size={12} className="fill-gold text-gold" /> {venue.rating}
        </span>
      </button>
      <div className="p-5">
        <h3 className="font-serif text-xl">{venue.name}</h3>
        <p className="mt-1 flex items-center gap-1 text-sm text-navy/60"><MapPin size={14} /> {venue.area}, {venue.city}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {venue.types.map((t) => <span key={t} className="rounded-full bg-navy/5 px-2.5 py-0.5 text-xs">{t}</span>)}
        </div>
        <div className="mt-4 flex items-center justify-between text-sm">
          <span className="flex items-center gap-1 text-navy/70"><Users size={14} /> {venue.minGuests}-{venue.maxGuests}</span>
          <span><strong className="text-lg">{inr(venue.pricePerDay)}</strong><span className="text-navy/50">/day</span></span>
        </div>
        <div className="mt-4 flex items-center justify-between border-t pt-4">
          <label className={`flex items-center gap-2 text-sm ${full ? "opacity-40" : "cursor-pointer"}`}>
            <input type="checkbox" checked={checked} disabled={full} onChange={() => toggleCompare(venue.id)} className="accent-[#C9A24B]" />
            Compare
          </label>
          <button onClick={() => openVenue(venue)} className="text-sm font-semibold text-gold hover:underline">Details →</button>
        </div>
      </div>
    </article>
  );
}