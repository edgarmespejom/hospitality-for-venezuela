import Link from "next/link";

const options = [
  {
    slug: "menu-item",
    label: "Option 1",
    title: "Donate Proceeds from a Menu Item",
    description:
      "Choose one dish or item from your menu and donate the proceeds throughout the campaign. Simple to set up, powerful in impact.",
    detail: "Best for: restaurants, cafés, bakeries",
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=500&fit=crop",
  },
  {
    slug: "cocktail",
    label: "Option 2",
    title: "Create a Charity Cocktail",
    description:
      "Feature a special cocktail and donate the proceeds. Brand partners are donating spirits to make participation even easier.",
    detail: "Best for: bars, restaurants with a bar program",
    img: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800&h=500&fit=crop",
  },
  {
    slug: "dinner",
    label: "Option 3",
    title: "Host a Fundraising Dinner",
    description:
      "Collaborate with a guest chef or partner brand to host a special one-night event and donate the evening's proceeds.",
    detail: "Best for: restaurants, hotels, private venues",
    img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=500&fit=crop",
  },
];

export default function JoinPage() {
  return (
    <div className="max-w-5xl mx-auto px-0 md:px-8 py-6 md:py-20">
      {/* Step indicator */}
      <div className="flex items-center gap-2 mb-6">
        <span className="w-6 h-6 rounded-full bg-coral text-cream text-xs font-black flex items-center justify-center">1</span>
        <span className="text-xs font-bold text-coral">Choose your option</span>
        <span className="flex-1 h-px bg-sand/60 mx-1" />
        <span className="w-6 h-6 rounded-full bg-sand/40 text-charcoal/30 text-xs font-black flex items-center justify-center">2</span>
        <span className="text-xs font-bold text-charcoal/30">Tell us about you</span>
      </div>

      <p className="text-palm font-bold uppercase tracking-widest text-sm mb-2">Get Involved</p>
      <h1 className="text-3xl font-black text-charcoal mb-2">How would you like to participate?</h1>
      <p className="text-charcoal/50 text-sm mb-10 max-w-xl">
        Pick the format that works best for your business. Every approach makes a real difference.
      </p>

      <div className="grid md:grid-cols-3 gap-6">
        {options.map((opt) => (
          <Link
            key={opt.slug}
            href={`/join/${opt.slug}`}
            className="group bg-white rounded-2xl border border-sand/60 shadow-sm hover:shadow-lg hover:border-coral/40 transition-all overflow-hidden flex flex-col"
          >
            <div className="overflow-hidden h-44">
              <img
                src={opt.img}
                alt={opt.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-6 flex flex-col flex-1">
              <p className="text-xs font-bold uppercase tracking-widest text-charcoal/40 mb-1">{opt.label}</p>
              <h2 className="font-black text-charcoal text-base mb-2 leading-snug">{opt.title}</h2>
              <p className="text-charcoal/60 text-sm leading-relaxed flex-1">{opt.description}</p>
              <p className="text-xs text-charcoal/35 italic mt-4 pt-4 border-t border-sand/50">{opt.detail}</p>
              <div className="mt-4 flex items-center gap-1.5 text-coral font-bold text-sm group-hover:gap-3 transition-all">
                Select this option
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </Link>
        ))}
      </div>

    </div>
  );
}
