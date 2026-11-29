import { Search, GitCompare, Send, PartyPopper } from "lucide-react";
import FadeIn from "./FadeIn";

const steps = [
  { icon: Search, title: "Discover", text: "Filter by event, city, guests and budget." },
  { icon: GitCompare, title: "Compare", text: "Shortlist up to three venues side by side." },
  { icon: Send, title: "Enquire", text: "Send one quick enquiry with your event details." },
  { icon: PartyPopper, title: "Celebrate", text: "Our team confirms and you enjoy the day." },
];

export default function HowItWorks() {
  return (
    <section id="how" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-5">
        <FadeIn className="mb-14 text-center"><h2 className="font-serif text-4xl">How it works</h2></FadeIn>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <FadeIn key={s.title} delay={i * 0.1} className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gold/15 text-gold"><s.icon size={28} /></div>
              <p className="text-xs text-navy/40">STEP {i + 1}</p>
              <h3 className="font-serif text-xl">{s.title}</h3>
              <p className="mt-2 text-sm text-navy/70">{s.text}</p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}