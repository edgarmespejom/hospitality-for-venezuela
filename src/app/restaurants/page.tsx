const restaurants = [
  { name: "La Mesa de Caracas", city: "Miami", state: "FL", dish: "Pabellón Criollo", since: "June 2025" },
  { name: "El Rincón Maracucho", city: "Houston", state: "TX", dish: "Patacón Pisao", since: "June 2025" },
  { name: "Sabor Venezolano", city: "New York", state: "NY", dish: "Cachapa con Queso", since: "May 2025" },
  { name: "Casa Andina Grill", city: "Los Angeles", state: "CA", dish: "Tequeños de Jamón", since: "May 2025" },
  { name: "Arepa Factory", city: "Chicago", state: "IL", dish: "Arepa de Reina Pepiada", since: "June 2025" },
  { name: "El Pelúo BBQ", city: "Atlanta", state: "GA", dish: "Pernil al Horno", since: "June 2025" },
];

export default function RestaurantsPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-20">
      <p className="text-palm font-bold uppercase tracking-widest text-sm mb-4">Our Partners</p>
      <h1 className="text-5xl font-black text-charcoal mb-4">Participating Restaurants</h1>
      <p className="text-charcoal/60 mb-12 text-lg">
        These restaurants have committed to donating proceeds to earthquake relief in Venezuela through Sun.Risas Inc.
      </p>

      <div className="grid md:grid-cols-2 gap-5">
        {restaurants.map((r) => (
          <div key={r.name} className="bg-white border border-sand rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-2">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-black text-lg text-charcoal">{r.name}</h3>
              <span className="text-xs text-cream bg-teal rounded-full px-3 py-1 font-bold whitespace-nowrap flex-shrink-0">{r.city}, {r.state}</span>
            </div>
            <p className="text-sm text-charcoal/60">
              <span className="font-bold text-mango">Designated dish:</span> {r.dish}
            </p>
            <p className="text-xs text-charcoal/40">Member since {r.since}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <p className="text-charcoal/50 mb-4 text-lg">Don&apos;t see your restaurant here?</p>
        <a href="/join" className="bg-coral text-cream font-black px-10 py-4 rounded-full hover:bg-red-400 transition-colors">
          Join the Campaign
        </a>
      </div>
    </div>
  );
}
