"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  ["Categories", "#categories"], ["Featured", "#featured"], ["Explore", "#explorer"],
  ["Pricing", "#pricing"], ["How it works", "#how"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-navy/80 backdrop-blur-md text-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <a href="#" className="font-serif text-2xl">Venue<span className="text-gold">Vista</span></a>
        <ul className="hidden gap-8 text-sm md:flex">
          {links.map(([l, h]) => (
            <li key={h}><a href={h} className="hover:text-gold transition">{l}</a></li>
          ))}
        </ul>
        <a href="#enquiry" className="hidden rounded-full bg-gold px-5 py-2 text-sm font-semibold text-navy md:block">Enquire Now</a>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <ul className="space-y-1 border-t border-white/10 px-5 pb-4 md:hidden">
          {[...links, ["Enquire Now", "#enquiry"]].map(([l, h]) => (
            <li key={h}><a href={h} onClick={() => setOpen(false)} className="block py-2">{l}</a></li>
          ))}
        </ul>
      )}
    </header>
  );
}