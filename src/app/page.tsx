import Link from "next/link";
import Image from "next/image";

const container = "max-w-5xl mx-auto px-8";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-cream px-4 pt-16 pb-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-palm/20 rounded-full -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-36 h-36 bg-coral/15 rounded-full translate-y-1/2 -translate-x-1/4" />
        <div className="absolute top-1/2 right-8 w-16 h-16 bg-mango/30 rounded-full" />

        <div className="relative max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-8">
            <Image
              src="/logo-text.png"
              alt="Hospitality for Venezuela"
              width={376}
              height={141}
              priority
              className="w-auto h-auto max-w-[280px] md:max-w-[376px]"
            />
          </div>

          <p className="text-lg text-charcoal/60 max-w-xl mx-auto mb-10 leading-relaxed">
            On June 24, 2026, two earthquakes devastated Venezuela, leaving thousands of families without homes, food, or medicine. Our industry can help. We&apos;re uniting the hospitality community to raise funds through menus and events, and turn everyday service into meaningful relief.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#why" className="border border-coral text-coral font-bold px-8 py-4 rounded-full text-base hover:bg-coral hover:text-cream transition-colors">
              Learn More
            </a>
            <Link href="/join" className="bg-coral text-cream font-bold px-8 py-4 rounded-full text-base hover:bg-red-400 transition-colors">
              Get Involved
            </Link>
          </div>
        </div>
      </section>

      {/* Why */}
      <section id="why" className="py-20 bg-white relative overflow-hidden">
        <div className="absolute top-10 left-0 w-32 h-32 bg-mango/20 rounded-full -translate-x-1/2" />
        <div className={`${container} relative`}>
          <p className="text-palm font-bold uppercase tracking-widest text-sm mb-3">The Crisis</p>
          <h2 className="text-4xl font-black text-charcoal mb-6">Why Venezuela. Why Now.</h2>
          <p className="text-charcoal/70 leading-relaxed mb-6 text-lg max-w-2xl">
            On June 24, 2026, two earthquakes — magnitude 7.2 and 7.5 — struck northern Venezuela within seconds of each other, the strongest in over a century. Buildings collapsed, hospitals were damaged, and power failed across entire regions. Over 2,000 lives lost. More than 11,000 injured. Tens of thousands still missing.
          </p>
          <p className="text-charcoal/60 leading-relaxed mb-8 max-w-2xl">
            What makes this even more urgent: Venezuela&apos;s years of political instability and economic collapse left its people with few resources and a healthcare system already pushed past its limits — making outside support not just helpful, but essential.
          </p>
          <a href="https://www.rescue.org" target="_blank" rel="noopener noreferrer" className="inline-block border border-coral text-coral font-bold px-8 py-4 rounded-full text-base hover:bg-coral hover:text-cream transition-colors">
            Learn More
          </a>
        </div>
      </section>

      {/* Goal bar */}
      <section className="bg-coral py-12">
        <div className={container}>
          <p className="text-cream/80 text-sm font-bold uppercase tracking-widest mb-2">Our Goal</p>
          <p className="text-cream text-2xl font-black max-w-2xl leading-snug">
            If every participating business raises at least $1,000, together we can create a meaningful, immediate impact for families on the ground. Small actions, multiplied across our industry, become something extraordinary.
          </p>
        </div>
      </section>

      {/* How to participate */}
      <section id="how" className="py-20 bg-cream relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-palm/15 rounded-full translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-1/4 w-24 h-24 bg-coral/10 rounded-full translate-y-1/2" />
        <div className={`${container} relative`}>
          <p className="text-teal font-bold uppercase tracking-widest text-sm mb-3">Get Involved</p>
          <h2 className="text-4xl font-black text-charcoal mb-3">How to Participate</h2>
          <p className="text-charcoal/50 mb-12 max-w-xl">Pick the format that works best for you. Every approach counts.</p>

          <div className="flex md:grid md:grid-cols-3 gap-4 md:gap-6 overflow-x-auto md:overflow-visible pb-2 md:pb-0 snap-x snap-mandatory scroll-smooth -mr-8 pr-8 md:mr-0 md:pr-0">
            {[
              {
                num: "01",
                label: "Option 1",
                border: "border-sand/60",
                labelColor: "text-charcoal/40",
                img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=360&fit=crop",
                title: "Donate Proceeds from a Menu Item",
                body: "Choose one dish and donate the proceeds throughout the month.",
                note: "Example: La Mar SF is donating proceeds from every Lomo Saltado sold.",
              },
              {
                num: "02",
                label: "Option 2",
                border: "border-sand/60",
                labelColor: "text-charcoal/40",
                img: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&h=360&fit=crop",
                title: "Create a Charity Cocktail",
                body: "Feature a special cocktail and donate the proceeds. Our partners are donating product to make it easy.",
                note: "Santa Teresa Rum & Cocuy La Capilla are donating products to participating restaurants.",
              },
              {
                num: "03",
                label: "Option 3",
                border: "border-sand/60",
                labelColor: "text-charcoal/40",
                img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=360&fit=crop",
                title: "Host a Fundraising Dinner",
                body: "Collaborate on a special event with a chef and donate the evening's proceeds.",
                note: "TartufLanghe has offered their Wynwood showroom for a private fundraising dinner.",
              },
            ].map(({ num, label, labelColor, border, img, title, body, note }) => (
              <div key={num} className={`bg-white rounded-2xl flex flex-col border ${border} shadow-sm overflow-hidden flex-shrink-0 w-[280px] md:w-auto snap-start`}>
                <img src={img} alt={title} className="w-full h-32 object-cover" />
                <div className="p-5 md:p-7 flex flex-col flex-1">
                  <p className={`text-xs font-bold uppercase tracking-widest mb-1 ${labelColor}`}>{label}</p>
                  <h3 className="font-black text-sm md:text-base text-charcoal mb-1">{title}</h3>
                  <p className="text-charcoal/60 text-sm leading-relaxed flex-1">{body}</p>
                  <p className="text-xs text-charcoal/40 italic mt-3 pt-3 border-t border-sand/60 hidden md:block">{note}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 hidden md:block">
            <Link href="/join" className="bg-coral text-cream font-bold px-10 py-4 rounded-full hover:bg-red-400 transition-colors">
              Get Involved
            </Link>
          </div>
        </div>
      </section>

      {/* Where donations go */}
      <section id="about" className="py-20 bg-white">
        <div className={container}>
          <p className="text-palm font-bold uppercase tracking-widest text-sm mb-3">Transparency</p>
          <h2 className="text-4xl font-black text-charcoal mb-6">Where Your Donations Go</h2>
          <p className="text-charcoal/60 leading-relaxed mb-8 text-lg max-w-2xl">
            Every dollar raised goes directly to <strong className="text-charcoal">Sun.Risas Inc.</strong>, a registered nonprofit with their team currently on the ground in Caracas.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-10">
            <div className="bg-white rounded-2xl p-6 border border-sand/60">
              <h3 className="font-bold text-sm mb-4 text-teal uppercase tracking-wider">Relief supplies being distributed</h3>
              <ul className="space-y-2 text-sm text-charcoal/70">
                {["Medical supplies", "Food", "Medicine", "Camping materials", "Essential emergency supplies"].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-coral flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-sand/60">
              <h3 className="font-bold text-sm mb-3 text-teal uppercase tracking-wider">Sun.Risas Inc.</h3>
              <p className="text-sm text-charcoal/60 leading-relaxed mb-3">
                A registered 501(c)(3) with boots on the ground in Caracas. 100% of proceeds reach families affected by the earthquake.
              </p>
              <address className="not-italic text-sm text-charcoal/40 mb-4">
                5335 NW 87th Ave, Suite C109<br />
                Doral, FL 33178
              </address>
              <div className="flex flex-col gap-2">
                <a href="https://www.sunrisas.org" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-charcoal/40 hover:text-charcoal/70 transition-colors">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 21a9 9 0 100-18 9 9 0 000 18zm0 0c-2.5 0-4-4-4-9s1.5-9 4-9 4 4 4 9-1.5 9-4 9zm-9-9h18" />
                  </svg>
                  <span className="text-xs">sunrisas.org</span>
                </a>
                <a href="https://www.instagram.com/sunrisasinc" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-charcoal/40 hover:text-charcoal/70 transition-colors">
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                  </svg>
                  <span className="text-xs">@sunrisasinc</span>
                </a>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Participating Restaurants */}
      <section className="py-20 bg-cream">
        <div className={container}>
          <p className="text-coral font-bold uppercase tracking-widest text-sm mb-3">Community</p>
          <h2 className="text-4xl font-black text-charcoal mb-3">Participating Restaurants</h2>
          <p className="text-charcoal/50 mb-12 max-w-xl">These businesses are turning their menus into a force for good.</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {[
              {
                img: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&h=500&fit=crop",
                dish: "Lomo Saltado",
                restaurant: "La Mar",
                location: "San Francisco, CA",
              },
              {
                img: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&h=500&fit=crop",
                dish: "Pabellón Criollo",
                restaurant: "Cacao Restaurant",
                location: "Miami, FL",
              },
              {
                img: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&h=500&fit=crop",
                dish: "Venezuela Sour",
                restaurant: "Coyo Taco",
                location: "Miami, FL",
              },
              {
                img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=500&fit=crop",
                dish: "Fundraising Dinner",
                restaurant: "TartufLanghe",
                location: "Miami, FL",
              },
            ].map(({ img, dish, restaurant, location }) => (
              <div key={restaurant} className="group">
                <div className="rounded-2xl overflow-hidden mb-4 aspect-[4/5]">
                  <img
                    src={img}
                    alt={dish}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <p className="font-black text-charcoal text-sm">{restaurant}</p>
                <p className="text-charcoal/40 text-xs mt-0.5">{location}</p>
                <p className="text-coral text-xs font-semibold mt-1 italic">{dish}</p>
              </div>
            ))}
          </div>

          <Link href="/restaurants" className="inline-block border border-coral text-coral font-bold px-8 py-4 rounded-full text-base hover:bg-coral hover:text-cream transition-colors">
            View All Restaurants
          </Link>
        </div>
      </section>
    </>
  );
}
