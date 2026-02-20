"use client";

import { useState, FormEvent } from "react";

const timeframeOptions = [
  "ASAP",
  "1\u20133 months",
  "3\u20136 months",
  "Just curious",
];

export default function AppraisalForm() {
  const [submitted, setSubmitted] = useState(false);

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
          Appraisal Request Received!
        </h3>
        <p className="mt-2 text-gray-600">
          Thanks for your enquiry. One of our team will be in touch shortly to
          arrange a convenient time for your free property appraisal.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 md:p-8 space-y-6"
    >
      {/* Property Address */}
      <div>
        <label
          htmlFor="address"
          className="block text-sm font-medium text-gray-700"
        >
          Property Address *
        </label>
        <input
          type="text"
          id="address"
          name="address"
          required
          className="mt-1.5 block w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 focus:border-[#07BAD1] focus:ring-2 focus:ring-[#07BAD1]/20 outline-none transition-colors"
          placeholder="e.g. 12 Smith Street, Burpengary QLD 4505"
        />
      </div>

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

      {/* Preferred Contact Method & Timeframe */}
      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <p className="block text-sm font-medium text-gray-700">
            Preferred Contact Method *
          </p>
          <div className="mt-2 flex gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="contactMethod"
                value="phone"
                defaultChecked
                className="w-4 h-4 text-[#07BAD1] border-gray-300 focus:ring-[#07BAD1]"
              />
              <span className="text-sm text-gray-700">Phone</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="contactMethod"
                value="email"
                className="w-4 h-4 text-[#07BAD1] border-gray-300 focus:ring-[#07BAD1]"
              />
              <span className="text-sm text-gray-700">Email</span>
            </label>
          </div>
        </div>
        <div>
          <label
            htmlFor="timeframe"
            className="block text-sm font-medium text-gray-700"
          >
            Selling Timeframe *
          </label>
          <select
            id="timeframe"
            name="timeframe"
            required
            className="mt-1.5 block w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 focus:border-[#07BAD1] focus:ring-2 focus:ring-[#07BAD1]/20 outline-none transition-colors"
          >
            <option value="">Select timeframe</option>
            {timeframeOptions.map((opt) => (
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
        Request Free Appraisal
      </button>
      <p className="text-xs text-gray-500 text-center">
        No obligation. Your details are kept confidential.
      </p>
    </form>
  );
}
