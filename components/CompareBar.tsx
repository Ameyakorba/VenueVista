"use client";
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useApp } from "./AppProvider";
import { venues } from "@/data/venues";
import { inr } from "./VenueCard";

export default function CompareBar() {
  const { compare, toggleCompare, clearCompare, compareOpen, setCompareOpen, enquire } = useApp();
  const selected = venues.filter((v) => compare.includes(v.id));

  useEffect(() => {
    if (!compareOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setCompareOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [compareOpen, setCompareOpen]);

  const rows: [string, (v: (typeof venues)[0]) => string][] = [
    ["Location", (v) => `${v.area}, ${v.city}`],
    ["Rating", (v) => `${v.rating} / 5`],
    ["Capacity", (v) => `${v.minGuests}-${v.maxGuests}`],
    ["Price / day", (v) => inr(v.pricePerDay)],
    ["Best for", (v) => v.types.join(", ")],
    ["Amenities", (v) => v.amenities.slice(0, 4).join(", ")],
  ];

  return (
    <>
      <AnimatePresence>
        {selected.length > 0 && (
          <motion.div initial={{ y: 100 }} animate={{ y: 0 }} exit={{ y: 100 }}
            className="fixed inset-x-3 bottom-3 z-40 mx-auto flex max-w-2xl items-center justify-between gap-3 rounded-2xl bg-navy p-4 text-white shadow-2xl">
            <div className="flex flex-wrap gap-2 text-sm">
              {selected.map((v) => (
                <span key={v.id} className="flex items-center gap-1 rounded-full bg-white/15 px-3 py-1">
                  {v.name}
                  <button onClick={() => toggleCompare(v.id)} aria-label={`Remove ${v.name}`}><X size={14} /></button>
                </span>
              ))}
            </div>
            <div className="flex shrink-0 gap-2">
              <button onClick={clearCompare} className="text-sm text-white/70 hover:text-white">Clear</button>
              <button disabled={selected.length < 2} onClick={() => setCompareOpen(true)}
                className="rounded-full bg-gold px-4 py-2 text-sm font-semibold text-navy disabled:opacity-40">
                Compare ({selected.length})
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {compareOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={() => setCompareOpen(false)}>
          <div role="dialog" aria-modal="true" aria-label="Compare venues" onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-4xl overflow-auto rounded-3xl bg-white p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-serif text-2xl">Compare venues</h3>
              <button onClick={() => setCompareOpen(false)} aria-label="Close"><X /></button>
            </div>
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr><th className="p-3" />{selected.map((v) => <th key={v.id} className="p-3 font-serif text-lg">{v.name}</th>)}</tr>
              </thead>
              <tbody>
                {rows.map(([label, fn]) => (
                  <tr key={label} className="border-t">
                    <td className="p-3 font-semibold text-navy/60">{label}</td>
                    {selected.map((v) => <td key={v.id} className="p-3">{fn(v)}</td>)}
                  </tr>
                ))}
                <tr className="border-t">
                  <td />
                  {selected.map((v) => (
                    <td key={v.id} className="p-3">
                      <button onClick={() => enquire(v.id)} className="rounded-full bg-navy px-4 py-2 text-white">Enquire</button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
}