"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, Check, Star, Users, MapPin } from "lucide-react";
import { useApp } from "./AppProvider";
import { inr } from "./VenueCard";

export default function VenueModal() {
  const { activeVenue: v, openVenue, enquire } = useApp();

  // Remember which image is selected for which venue; resets automatically when a different venue opens
  const [sel, setSel] = useState({ id: "", idx: 0 });
  const idx = v && sel.id === v.id ? sel.idx : 0;

  useEffect(() => {
    if (!v) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && openVenue(null);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [v, openVenue]);

  return (
    <AnimatePresence>
      {v && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => openVenue(null)}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={v.name}
            onClick={(e) => e.stopPropagation()}
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 60, opacity: 0 }}
            className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-3xl bg-white sm:rounded-3xl"
          >
            <div className="relative h-64 sm:h-96">
              <Image src={v.images[idx]} alt={v.name} fill sizes="900px" className="object-cover" />
              <button onClick={() => openVenue(null)} aria-label="Close" className="absolute right-4 top-4 rounded-full bg-white p-2 shadow">
                <X size={18} />
              </button>
              <div className="absolute bottom-3 left-3 flex gap-2">
                {v.images.map((src, i) => (
                  <button
                    key={`${src}-${i}`}
                    onClick={() => setSel({ id: v.id, idx: i })}
                    aria-label={`Image ${i + 1}`}
                    className={`relative h-12 w-16 overflow-hidden rounded-lg border-2 ${i === idx ? "border-gold" : "border-white/60"}`}
                  >
                    <Image src={src} alt="" fill sizes="64px" className="object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-serif text-3xl">{v.name}</h3>
                  <p className="mt-1 flex items-center gap-1 text-navy/60">
                    <MapPin size={15} /> {v.area}, {v.city}
                  </p>
                </div>
                <span className="flex items-center gap-1 rounded-full bg-gold/15 px-3 py-1 font-semibold">
                  <Star size={14} className="fill-gold text-gold" /> {v.rating}
                </span>
              </div>

              <p className="mt-4 text-navy/80">{v.description}</p>

              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="mb-3 font-semibold">Amenities</h4>
                  <ul className="grid grid-cols-1 gap-2 text-sm">
                    {v.amenities.map((a) => (
                      <li key={a} className="flex items-center gap-2">
                        <Check size={15} className="text-gold" /> {a}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-3 rounded-2xl bg-cream p-5">
                  <p className="flex items-center gap-2 text-sm">
                    <Users size={16} /> Capacity: {v.minGuests}-{v.maxGuests} guests
                  </p>
                  <p className="text-sm text-navy/60">Starting from</p>
                  <p className="font-serif text-3xl">
                    {inr(v.pricePerDay)}
                    <span className="text-base text-navy/50">/day</span>
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {v.types.map((t) => (
                      <span key={t} className="rounded-full bg-white px-2.5 py-0.5 text-xs">{t}</span>
                    ))}
                  </div>
                  <button
                    onClick={() => enquire(v.id)}
                    className="w-full rounded-full bg-navy py-3 font-semibold text-white hover:bg-navy/90"
                  >
                    Enquire about this venue
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}