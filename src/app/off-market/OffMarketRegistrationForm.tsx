"use client";

import { useState, FormEvent } from "react";

const suburbs = [
  "Burpengary",
  "Caboolture",
  "Narangba",
  "Morayfield",
  "Deception Bay",
  "North Lakes",
];

const budgetOptions = [
  "Under $400K",
  "$400K\u2013$500K",
  "$500K\u2013$600K",
  "$600K\u2013$700K",
  "$700K\u2013$800K",
  "$800K\u2013$1M",
  "$1M+",
];

const bedroomOptions = ["1", "2", "3", "4", "5+"];

export default function OffMarketRegistrationForm() {
  const [submitted, setSubmitted] = useState(false);
  const [selectedSuburbs, setSelectedSuburbs] = useState<string[]>([]);

  const toggleSuburb = (suburb: string) => {
    setSelectedSuburbs((prev) =>
      prev.includes(suburb)
        ? prev.filter((s) => s !== suburb)
        : [...prev, suburb]
    );
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // In production, send to API route or CRM
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
          <svg
            className="w-8 h-8 text-green-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h3 className="mt-4 text-xl font-semibold text-gray-900">
          You&apos;re Registered!
        </h3>
        <p className="mt-2 text-gray-600">
          Thanks for registering your interest. We&apos;ll be in touch as soon
          as a matching off-market property becomes available.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 md:p-8 space-y-6"
    >
      {/* Name */}
      <div>
        <label
          htmlFor="name"
          className="block text-sm font-medium text-gray-700"
        >
          Full Name *
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          className="mt-1.5 block w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 focus:border-[#07BAD1] focus:ring-2 focus:ring-[#07BAD1]/20 outline-none transition-colors"
          placeholder="Your full name"
        />
      </div>

      {/* Email & Phone */}
      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700"
          >
            Email *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            className="mt-1.5 block w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 focus:border-[#07BAD1] focus:ring-2 focus:ring-[#07BAD1]/20 outline-none transition-colors"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-gray-700"
          >
            Phone *
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            required
            className="mt-1.5 block w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 focus:border-[#07BAD1] focus:ring-2 focus:ring-[#07BAD1]/20 outline-none transition-colors"
            placeholder="04XX XXX XXX"
          />
        </div>
      </div>

      {/* Budget Range */}
      <div>
        <label
          htmlFor="budget"
          className="block text-sm font-medium text-gray-700"
        >
          Budget Range *
        </label>
        <select
          id="budget"
          name="budget"
          required
          className="mt-1.5 block w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 focus:border-[#07BAD1] focus:ring-2 focus:ring-[#07BAD1]/20 outline-none transition-colors"
        >
          <option value="">Select your budget</option>
          {budgetOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      {/* Preferred Suburbs */}
      <div>
        <p className="block text-sm font-medium text-gray-700">
          Preferred Suburbs *
        </p>
        <div className="mt-2 grid grid-cols-2 sm:grid-cols-3 gap-3">
          {suburbs.map((suburb) => (
            <label
              key={suburb}
              className={`flex items-center gap-2.5 px-4 py-2.5 rounded-lg border cursor-pointer transition-colors ${
                selectedSuburbs.includes(suburb)
                  ? "border-[#07BAD1] bg-[#07BAD1]/5 text-[#07BAD1]"
                  : "border-gray-300 text-gray-700 hover:border-gray-400"
              }`}
            >
              <input
                type="checkbox"
                name="suburbs"
                value={suburb}
                checked={selectedSuburbs.includes(suburb)}
                onChange={() => toggleSuburb(suburb)}
                className="sr-only"
              />
              <span
                className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                  selectedSuburbs.includes(suburb)
                    ? "bg-[#07BAD1] border-[#07BAD1]"
                    : "border-gray-400"
                }`}
              >
                {selectedSuburbs.includes(suburb) && (
                  <svg
                    className="w-3 h-3 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </span>
              <span className="text-sm font-medium">{suburb}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Property Type & Bedrooms */}
      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="propertyType"
            className="block text-sm font-medium text-gray-700"
          >
            Property Type *
          </label>
          <select
            id="propertyType"
            name="propertyType"
            required
            className="mt-1.5 block w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 focus:border-[#07BAD1] focus:ring-2 focus:ring-[#07BAD1]/20 outline-none transition-colors"
          >
            <option value="">Select type</option>
            <option value="house">House</option>
            <option value="unit">Unit / Townhouse</option>
            <option value="land">Land</option>
          </select>
        </div>
        <div>
          <label
            htmlFor="bedrooms"
            className="block text-sm font-medium text-gray-700"
          >
            Minimum Bedrooms *
          </label>
          <select
            id="bedrooms"
            name="bedrooms"
            required
            className="mt-1.5 block w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 focus:border-[#07BAD1] focus:ring-2 focus:ring-[#07BAD1]/20 outline-none transition-colors"
          >
            <option value="">Select bedrooms</option>
            {bedroomOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="w-full py-3.5 bg-[#07BAD1] text-white font-semibold rounded-lg hover:bg-[#07BAD1]/90 transition-colors shadow-sm text-lg"
      >
        Register for Off-Market Access
      </button>
      <p className="text-xs text-gray-500 text-center">
        Your details are kept confidential and will only be used to match you
        with suitable properties.
      </p>
    </form>
  );
}
