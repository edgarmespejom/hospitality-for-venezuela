"use client";
import { useState } from "react";

const faqs = [
  { q: "Is there a minimum donation amount?", a: "No minimum. But our goal is for each participating restaurant to raise at least $1,000 by July 30 — together, that adds up to meaningful, life-changing relief." },
  { q: "Which dish should I designate?", a: "Any dish you choose. Popular items maximize impact, but some owners pick something with personal meaning. There's no wrong answer." },
  { q: "Can I participate with a cocktail instead of a dish?", a: "Yes — Santa Teresa Rum and Cocuy La Capilla are donating products to participating restaurants. We can connect you to feature a charity cocktail and donate the proceeds." },
  { q: "What about a fundraising dinner?", a: "TartufLanghe has offered their Wynwood showroom for a private fundraising dinner. If you know a chef interested in collaborating, reach out and we'll make it happen." },
  { q: "Where do the donations go?", a: "Directly to Sun.Risas Inc., a registered nonprofit operating in both the US and Venezuela. Their team is currently on the ground in Caracas distributing medical supplies, food, medicine, camping materials, and emergency essentials." },
  { q: "Who is organizing this?", a: "This initiative is coordinated by Sori Creative in collaboration with Sun.Risas Inc. to ensure every contribution reaches those who need it most." },
  { q: "How do I transfer the proceeds?", a: "After registering you'll get access to our secure donation portal. Transfer via ACH, check, or card at the end of each month." },
  { q: "Will my restaurant be listed on the website?", a: "Yes — all participating restaurants appear in our public directory with their designated dish." },
  { q: "Is Sun.Risas Inc. a registered nonprofit?", a: "Yes. Sun.Risas Inc. is a registered 501(c)(3). Donations may be tax-deductible — consult your tax advisor." },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-sand/60 py-5">
      <button
        className="w-full flex justify-between items-start gap-4 text-left font-bold text-charcoal hover:text-coral transition-colors"
        onClick={() => setOpen(!open)}
      >
        <span>{q}</span>
        <span className="text-coral text-xl flex-shrink-0">{open ? "−" : "+"}</span>
      </button>
      {open && <p className="mt-3 text-charcoal/60 text-sm leading-relaxed">{a}</p>}
    </div>
  );
}

export default function FAQPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-20">
      <p className="text-palm font-bold uppercase tracking-widest text-sm mb-3">Questions?</p>
      <h1 className="text-5xl font-black text-charcoal mb-10">FAQ</h1>
      <div>
        {faqs.map((faq) => (
          <FAQItem key={faq.q} {...faq} />
        ))}
      </div>
    </div>
  );
}
