"use client";
import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import type { Venue } from "@/data/venues";

export type Filters = { eventType: string; city: string; guests: number; maxBudget: number; sortBy: string };
export const MAX_BUDGET = 500000;
export const defaultFilters: Filters = { eventType: "", city: "", guests: 0, maxBudget: MAX_BUDGET, sortBy: "rating" };

type Ctx = {
  filters: Filters;
  setFilters: (f: Partial<Filters>) => void;
  resetFilters: () => void;
  activeVenue: Venue | null;
  openVenue: (v: Venue | null) => void;
  compare: string[];
  toggleCompare: (id: string) => void;
  clearCompare: () => void;
  compareOpen: boolean;
  setCompareOpen: (b: boolean) => void;
  enquiryVenueId: string;
  enquire: (venueId: string) => void;
  scrollTo: (id: string) => void;
};

const AppCtx = createContext<Ctx | null>(null);
export const useApp = () => {
  const c = useContext(AppCtx);
  if (!c) throw new Error("useApp must be used inside AppProvider");
  return c;
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [filters, setF] = useState<Filters>(defaultFilters);
  const [activeVenue, openVenue] = useState<Venue | null>(null);
  const [compare, setCompare] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [enquiryVenueId, setEnquiryVenueId] = useState("");

  const scrollTo = useCallback((id: string) => {
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 50);
  }, []);

  const value: Ctx = {
    filters,
    setFilters: (f) => setF((p) => ({ ...p, ...f })),
    resetFilters: () => setF(defaultFilters),
    activeVenue,
    openVenue,
    compare,
    toggleCompare: (id) =>
      setCompare((p) => (p.includes(id) ? p.filter((x) => x !== id) : p.length < 3 ? [...p, id] : p)),
    clearCompare: () => setCompare([]),
    compareOpen,
    setCompareOpen,
    enquiryVenueId,
    enquire: (id) => {
      setEnquiryVenueId(id);
      openVenue(null);
      setCompareOpen(false);
      scrollTo("enquiry");
    },
    scrollTo,
  };

  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>;
}