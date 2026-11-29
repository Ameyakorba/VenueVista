"use client";
import { useState } from "react";
import { CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { venues } from "@/data/venues";
import { enquirySchema } from "@/lib/validation";
import { useApp } from "./AppProvider";
import FadeIn from "./FadeIn";

type FieldErrors = Record<string, string[] | undefined>;
const empty = { name: "", email: "", phone: "", venueId: "", eventType: "", eventDate: "", guestCount: "", message: "", website: "" };

export default function EnquiryForm() {
  const { enquiryVenueId } = useApp();
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [serverMsg, setServerMsg] = useState("");
  const [result, setResult] = useState<{ id: number; venueName: string } | null>(null);
  const [tomorrow] = useState(() => new Date(Date.now() + 86400000).toISOString().slice(0, 10));

  // Pre-fill the venue when "Enquire" is clicked elsewhere (no useEffect needed)
  const [prevVenueId, setPrevVenueId] = useState(enquiryVenueId);
  if (enquiryVenueId !== prevVenueId) {
    setPrevVenueId(enquiryVenueId);
    if (enquiryVenueId) setForm((f) => ({ ...f, venueId: enquiryVenueId }));
  }

  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const validateField = (k: keyof typeof empty) => {
    const r = enquirySchema.safeParse(form);
    const errs = r.success ? {} : r.error.flatten().fieldErrors;
    setErrors((p) => ({ ...p, [k]: (errs as FieldErrors)[k] }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerMsg("");
    const parsed = enquirySchema.safeParse(form);
    if (!parsed.success) {
      setErrors(parsed.error.flatten().fieldErrors as FieldErrors);
      return;
    }
    setErrors({});
    setStatus("loading");
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.status === 201) {
        setResult({ id: data.id, venueName: data.venueName ?? "" });
        setStatus("success");
        setForm(empty);
        return;
      }
      if (data.fieldErrors) setErrors(data.fieldErrors);
      setServerMsg(data.error ?? "Something went wrong.");
      setStatus("error");
    } catch {
      setServerMsg("Network error. Check your connection and try again.");
      setStatus("error");
    }
  };

  const base = "mt-1 w-full rounded-lg border bg-white px-3 py-3 text-sm";
  const cls = (k: string) => `${base} ${errors[k] ? "border-red-500" : "border-navy/20"}`;
  const err = (k: string) =>
    errors[k]?.[0] ? (
      <p id={`${k}-err`} role="alert" className="mt-1 text-xs text-red-600">
        {errors[k]![0]}
      </p>
    ) : null;
  const aria = (k: string) => ({
    "aria-invalid": !!errors[k],
    "aria-describedby": errors[k] ? `${k}-err` : undefined,
  });

  return (
    <section id="enquiry" className="scroll-mt-16 bg-cream py-24">
      <div className="mx-auto max-w-3xl px-5">
        <FadeIn className="mb-10 text-center">
          <h2 className="font-serif text-4xl">Plan your event with us</h2>
          <p className="mt-3 text-navy/70">Share a few details and we will get back within 24 hours.</p>
        </FadeIn>

        {status === "success" && result ? (
          <div className="rounded-3xl bg-white p-10 text-center shadow-lg" role="status">
            <CheckCircle2 className="mx-auto text-green-600" size={56} />
            <h3 className="mt-4 font-serif text-3xl">Enquiry received!</h3>
            <p className="mt-2 text-navy/70">
              Reference ID: <strong>VV-{String(result.id).padStart(5, "0")}</strong>
            </p>
            {result.venueName && <p className="text-navy/70">Venue: {result.venueName}</p>}
            <p className="mt-2 text-sm text-navy/60">Our team will contact you shortly.</p>
            <button onClick={() => setStatus("idle")} className="mt-6 rounded-full bg-navy px-6 py-3 text-white">
              Send another enquiry
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="relative space-y-5 rounded-3xl bg-white p-6 shadow-lg sm:p-10">
            {status === "error" && (
              <div role="alert" className="flex items-start gap-2 rounded-lg bg-red-50 p-4 text-sm text-red-700">
                <AlertCircle size={18} className="mt-0.5 shrink-0" />
                <div>
                  {serverMsg} <button type="submit" className="font-semibold underline">Try again</button>
                </div>
              </div>
            )}

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-sm">Full name
                <input className={cls("name")} value={form.name} onChange={set("name")} onBlur={() => validateField("name")} autoComplete="name" {...aria("name")} />
                {err("name")}
              </label>
              <label className="text-sm">Email
                <input type="email" className={cls("email")} value={form.email} onChange={set("email")} onBlur={() => validateField("email")} autoComplete="email" {...aria("email")} />
                {err("email")}
              </label>
              <label className="text-sm">Phone
                <input type="tel" className={cls("phone")} value={form.phone} onChange={set("phone")} onBlur={() => validateField("phone")} autoComplete="tel" placeholder="+91 98765 43210" {...aria("phone")} />
                {err("phone")}
              </label>
              <label className="text-sm">Venue
                <select className={cls("venueId")} value={form.venueId} onChange={set("venueId")} onBlur={() => validateField("venueId")} {...aria("venueId")}>
                  <option value="">Select a venue</option>
                  {venues.map((v) => (
                    <option key={v.id} value={v.id}>{v.name} ({v.city})</option>
                  ))}
                </select>
                {err("venueId")}
              </label>
              <label className="text-sm">Event type
                <select className={cls("eventType")} value={form.eventType} onChange={set("eventType")} onBlur={() => validateField("eventType")} {...aria("eventType")}>
                  <option value="">Select type</option>
                  {["Wedding", "Corporate", "Party", "Conference", "Other"].map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
                {err("eventType")}
              </label>
              <label className="text-sm">Event date
                <input type="date" min={tomorrow} suppressHydrationWarning className={cls("eventDate")} value={form.eventDate} onChange={set("eventDate")} onBlur={() => validateField("eventDate")} {...aria("eventDate")} />
                {err("eventDate")}
              </label>
              <label className="text-sm sm:col-span-2">Guest count
                <input type="number" min={1} className={cls("guestCount")} value={form.guestCount} onChange={set("guestCount")} onBlur={() => validateField("guestCount")} {...aria("guestCount")} />
                {err("guestCount")}
              </label>
            </div>

            <label className="block text-sm">Message (optional)
              <textarea rows={4} className={cls("message")} value={form.message} onChange={set("message")} {...aria("message")} />
              {err("message")}
            </label>

            {/* Honeypot: hidden from humans */}
            <div aria-hidden className="absolute -left-[9999px]">
              <input tabIndex={-1} autoComplete="off" value={form.website} onChange={set("website")} />
            </div>

            <button
              disabled={status === "loading"}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-navy py-3.5 font-semibold text-white transition hover:bg-navy/90 disabled:opacity-60"
            >
              {status === "loading" ? (
                <>
                  <Loader2 className="animate-spin" size={18} /> Sending...
                </>
              ) : (
                "Send enquiry"
              )}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}