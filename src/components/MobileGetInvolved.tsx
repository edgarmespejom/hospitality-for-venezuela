"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function MobileGetInvolved() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.querySelector("section");
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`md:hidden fixed bottom-0 left-0 right-0 z-40 transition-transform duration-300 ${visible ? "translate-y-0" : "translate-y-full"}`}>
      <div className="bg-white/80 backdrop-blur border-t border-sand/40 px-4 py-3 safe-area-pb">
        <Link
          href="/join"
          className="block w-full bg-coral text-cream font-bold text-center py-3 rounded-full hover:bg-red-400 transition-colors"
        >
          Get Involved
        </Link>
      </div>
    </div>
  );
}
