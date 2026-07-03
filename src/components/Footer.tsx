import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-espresso text-cream pt-12 pb-8 mt-auto">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <p className="font-black text-lg">
            <span className="text-coral">Hospitality</span>{" "}
            <span className="italic">for</span>{" "}
            Venezuela
          </p>
          <p className="text-sand/70 text-xs mt-2 leading-relaxed max-w-xs">
            Hospitality for Venezuela is a month-long initiative inviting restaurants, bars, cafés, bakeries, hotels, and hospitality brands to raise funds through special menu items and community events.
          </p>
          <p className="text-sand/60 text-xs mt-3 leading-relaxed">
            An initiative coordinated by Sori Creative in partnership with Sun.Risas Inc.
          </p>
          <a href="https://www.instagram.com/sori.creative" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 mt-2 text-sand/50 hover:text-sand transition-colors">
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
            </svg>
            <span className="text-xs">@sori.creative</span>
          </a>
        </div>
        <div>
          <p className="font-bold text-sm mb-3 text-mango uppercase tracking-wider">Nonprofit Partner</p>
          <p className="text-sand text-sm leading-relaxed">Sun.Risas Inc.</p>
          <address className="not-italic text-sand/60 text-xs mt-1 leading-relaxed">
            5335 NW 87th Ave, Suite C109<br />
            Doral, FL 33178
          </address>
          <Link href="/join" className="inline-block mt-4 bg-coral text-cream text-sm font-bold px-5 py-2 rounded-full hover:bg-red-400 transition-colors">
            Donate
          </Link>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 mt-10 border-t border-white/10 pt-4 text-center text-xs text-sand/40">
        © {new Date().getFullYear()} Hospitality for Venezuela · All proceeds to Sun.Risas Inc.
      </div>
    </footer>
  );
}
