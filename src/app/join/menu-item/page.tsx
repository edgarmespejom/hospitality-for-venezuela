"use client";
import { useState } from "react";
import Link from "next/link";

export default function MenuItemForm() {
  const [submitted, setSubmitted] = useState(false);
  const [donation, setDonation] = useState("");
  const [timeline, setTimeline] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-8 py-32 text-center">
        <div className="w-16 h-16 rounded-full bg-palm/20 flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-palm" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-4xl font-black text-charcoal mb-4">You&apos;re in!</h1>
        <p className="text-lg text-charcoal/60 leading-relaxed mb-8">
          Thank you for joining Hospitality for Venezuela. Our team will be in touch within 24 hours with your campaign materials and next steps.
        </p>
        <Link href="/" className="inline-block border border-coral text-coral font-bold px-8 py-3 rounded-full hover:bg-coral hover:text-cream transition-colors">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-0 md:px-8 py-4 md:py-20">
      {/* Step indicator */}
      <div className="flex items-center gap-2 mb-10">
        <span className="w-6 h-6 rounded-full bg-sand/40 text-charcoal/30 text-xs font-black flex items-center justify-center">1</span>
        <span className="text-xs font-bold text-charcoal/30">Choose your option</span>
        <span className="flex-1 h-px bg-sand/60 mx-1" />
        <span className="w-6 h-6 rounded-full bg-coral text-cream text-xs font-black flex items-center justify-center">2</span>
        <span className="text-xs font-bold text-coral">Tell us about you</span>
      </div>

      {/* Back */}
      <Link href="/join" className="inline-flex items-center gap-1.5 text-charcoal/40 hover:text-charcoal text-sm mb-8 transition-colors">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to options
      </Link>

      <p className="text-coral font-bold uppercase tracking-widest text-xs mb-1">Option 1</p>
      <h1 className="text-2xl font-black text-charcoal mb-1">Feature a Special Menu Item</h1>
      <p className="text-charcoal/50 text-sm mb-8">Fill out the details below and we&apos;ll be in touch within 24 hours.</p>

      <form onSubmit={handleSubmit} className="space-y-10">

        {/* Restaurant Info */}
        <fieldset className="space-y-5">
          <legend className="text-xs font-black uppercase tracking-widest text-charcoal/40 pb-3 border-b border-sand/60 w-full">Your Restaurant</legend>
          {[
            { id: "restaurantName", label: "Restaurant Name", type: "text", required: true },
            { id: "contactName", label: "Restaurant Contact", type: "text", required: true },
            { id: "email", label: "Email", type: "email", required: true },
            { id: "phone", label: "Phone", type: "tel", required: false },
            { id: "city", label: "City", type: "text", required: true },
            { id: "instagram", label: "Instagram Account", type: "text", required: false, placeholder: "@yourrestaurant" },
          ].map(({ id, label, type, required, placeholder }) => (
            <div key={id}>
              <label htmlFor={id} className="block text-sm font-bold text-charcoal mb-1.5">
                {label} {required && <span className="text-coral">*</span>}
              </label>
              <input
                id={id}
                name={id}
                type={type}
                required={required}
                placeholder={placeholder}
                className="w-full border border-sand rounded-xl px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal placeholder:text-charcoal/25"
              />
            </div>
          ))}
        </fieldset>

        {/* Menu Item */}
        <fieldset className="space-y-5">
          <legend className="text-xs font-black uppercase tracking-widest text-charcoal/40 pb-3 border-b border-sand/60 w-full">Menu Item</legend>
          <div>
            <label htmlFor="menuItemName" className="block text-sm font-bold text-charcoal mb-1.5">
              Menu Item Name <span className="text-coral">*</span>
            </label>
            <input
              id="menuItemName"
              name="menuItemName"
              type="text"
              required
              placeholder="e.g. Lomo Saltado"
              className="w-full border border-sand rounded-xl px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal placeholder:text-charcoal/25"
            />
          </div>
          <div>
            <label htmlFor="menuItemDescription" className="block text-sm font-bold text-charcoal mb-1.5">
              Menu Item Description
            </label>
            <textarea
              id="menuItemDescription"
              name="menuItemDescription"
              rows={3}
              placeholder="Briefly describe the dish…"
              className="w-full border border-sand rounded-xl px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal resize-none placeholder:text-charcoal/25"
            />
          </div>
        </fieldset>

        {/* How many items */}
        <fieldset className="space-y-4">
          <legend className="text-xs font-black uppercase tracking-widest text-charcoal/40 pb-3 border-b border-sand/60 w-full">How many items are you featuring?</legend>
          {["One", "Two", "Three or more"].map((opt) => (
            <label key={opt} className="flex items-center gap-3 cursor-pointer group">
              <input type="radio" name="itemCount" value={opt} className="accent-coral w-4 h-4" />
              <span className="text-sm text-charcoal group-hover:text-coral transition-colors">{opt}</span>
            </label>
          ))}
        </fieldset>

        {/* Donation */}
        <fieldset className="space-y-4">
          <legend className="text-xs font-black uppercase tracking-widest text-charcoal/40 pb-3 border-b border-sand/60 w-full">Donation</legend>
          {["Portion of proceeds", "All proceeds"].map((opt) => (
            <label key={opt} className="flex items-center gap-3 cursor-pointer group">
              <input
                type="radio"
                name="donation"
                value={opt}
                onChange={() => setDonation(opt)}
                className="accent-coral w-4 h-4"
              />
              <span className="text-sm text-charcoal group-hover:text-coral transition-colors">{opt}</span>
            </label>
          ))}
          <label className="flex items-center gap-3 cursor-pointer group">
            <input
              type="radio"
              name="donation"
              value="other"
              onChange={() => setDonation("other")}
              className="accent-coral w-4 h-4"
            />
            <span className="text-sm text-charcoal group-hover:text-coral transition-colors">Other</span>
          </label>
          {donation === "other" && (
            <input
              name="donationOther"
              type="text"
              placeholder="Describe your donation structure…"
              className="w-full border border-sand rounded-xl px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal placeholder:text-charcoal/25 mt-1"
            />
          )}
        </fieldset>

        {/* Campaign Timeline */}
        <fieldset className="space-y-4">
          <legend className="text-xs font-black uppercase tracking-widest text-charcoal/40 pb-3 border-b border-sand/60 w-full">Campaign Timeline</legend>
          {["One weekend", "One week", "Throughout July"].map((opt) => (
            <label key={opt} className="flex items-center gap-3 cursor-pointer group">
              <input
                type="radio"
                name="timeline"
                value={opt}
                onChange={() => setTimeline(opt)}
                className="accent-coral w-4 h-4"
              />
              <span className="text-sm text-charcoal group-hover:text-coral transition-colors">{opt}</span>
            </label>
          ))}
          <label className="flex items-center gap-3 cursor-pointer group">
            <input
              type="radio"
              name="timeline"
              value="custom"
              onChange={() => setTimeline("custom")}
              className="accent-coral w-4 h-4"
            />
            <span className="text-sm text-charcoal group-hover:text-coral transition-colors">Custom dates</span>
          </label>
          {timeline === "custom" && (
            <div className="grid grid-cols-2 gap-3 mt-1">
              <div>
                <label className="text-xs text-charcoal/50 mb-1 block">Start date</label>
                <input type="date" name="startDate" className="w-full border border-sand rounded-xl px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal" />
              </div>
              <div>
                <label className="text-xs text-charcoal/50 mb-1 block">End date</label>
                <input type="date" name="endDate" className="w-full border border-sand rounded-xl px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal" />
              </div>
            </div>
          )}
        </fieldset>

        {/* Anything else */}
        <fieldset className="space-y-4">
          <legend className="text-xs font-black uppercase tracking-widest text-charcoal/40 pb-3 border-b border-sand/60 w-full">Anything else?</legend>
          <textarea
            name="notes"
            rows={4}
            placeholder="Share anything you'd like us to know…"
            className="w-full border border-sand rounded-xl px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal resize-none placeholder:text-charcoal/25"
          />
        </fieldset>

        <button
          type="submit"
          className="w-full bg-coral text-cream font-black py-4 rounded-full text-base hover:bg-red-400 transition-colors"
        >
          Submit
        </button>

        <p className="text-xs text-charcoal/35 text-center">
          No payment info required at this stage. Our team will follow up within 24 hours.
        </p>
      </form>
    </div>
  );
}

