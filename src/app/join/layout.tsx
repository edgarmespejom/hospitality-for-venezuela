"use client";
import { useRouter } from "next/navigation";

export default function JoinLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  return (
    <>
      {/* Mobile: full-screen modal */}
      <div className="md:hidden fixed inset-0 z-50 bg-cream overflow-y-auto">
        <div className="flex justify-end px-5 pt-4">
          <button
            onClick={() => router.push("/")}
            aria-label="Close"
            className="w-9 h-9 rounded-full bg-white border border-sand/60 flex items-center justify-center shadow-sm hover:bg-sand/20 transition-colors"
          >
            <svg className="w-4 h-4 text-charcoal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="px-4 pt-3 pb-16">
          {children}
        </div>
      </div>

      {/* Desktop: normal page */}
      <div className="hidden md:block">
        {children}
      </div>
    </>
  );
}
