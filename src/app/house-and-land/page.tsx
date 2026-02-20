import type { Metadata } from "next";
import Link from "next/link";
import CTASection from "@/components/CTASection";

/* ------------------------------------------------------------------ */
/*  Metadata                                                           */
/* ------------------------------------------------------------------ */

export const metadata: Metadata = {
  title:
    "House and Land Packages Moreton Bay | Land for Sale Caboolture | Thomson Property Group",
  description:
    "Explore house and land packages across Moreton Bay including Caboolture, Burpengary, Narangba, and Morayfield. QLD $30K First Home Owner Grant available. Fixed pricing, brand new homes. Thomson Property Group.",
  openGraph: {
    title: "House and Land Packages Moreton Bay | Thomson Property Group",
    description:
      "Find house and land packages in Caboolture, Burpengary, Narangba and Morayfield. New homes from $480K with QLD First Home Owner Grant.",
  },
  alternates: {
    canonical: "https://www.thomsonpropertygroup.com.au/house-and-land",
  },
};

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const benefits = [
  {
    title: "$30,000 QLD First Home Owner Grant",
    description:
      "Eligible first home buyers can receive a $30,000 grant from the Queensland Government when purchasing a brand new home valued under $750,000.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Brand New Home",
    description:
      "Everything is new - from the kitchen and bathrooms to the roof and wiring. Enjoy modern energy-efficient design with full builder warranties.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
      </svg>
    ),
  },
  {
    title: "Choose Your Design",
    description:
      "Select from a range of floorplans and facades to suit your lifestyle. Customise your kitchen, bathroom finishes, and colour schemes.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />
      </svg>
    ),
  },
  {
    title: "Fixed Pricing",
    description:
      "Know exactly what you're paying upfront. House and land packages come with fixed-price contracts so there are no surprises during the build.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
];

const suburbCards = [
  {
    name: "Caboolture",
    slug: "caboolture",
    description:
      "Affordable new builds close to Caboolture Hospital, train station, and major shopping. Ideal for first home buyers.",
    priceRange: "From $480,000",
    estates: "3 active estates",
  },
  {
    name: "Burpengary",
    slug: "burpengary",
    description:
      "Modern estates with train access to Brisbane CBD. Growing retail precinct and family-friendly community.",
    priceRange: "From $530,000",
    estates: "2 active estates",
  },
  {
    name: "Narangba",
    slug: "narangba",
    description:
      "Premium lots in one of Moreton Bay's most sought-after family suburbs. Top school zones and bushland settings.",
    priceRange: "From $580,000",
    estates: "2 active estates",
  },
  {
    name: "Morayfield",
    slug: "morayfield",
    description:
      "New master-planned communities near Morayfield Shopping Centre. Strong growth area with excellent amenities.",
    priceRange: "From $500,000",
    estates: "4 active estates",
  },
];

const steps = [
  {
    step: "01",
    title: "Choose Location",
    description:
      "Pick your preferred suburb across the Moreton Bay Region. Consider proximity to schools, work, and lifestyle.",
  },
  {
    step: "02",
    title: "Select Your Lot",
    description:
      "Browse available lots in established and upcoming estates. Choose the size, orientation, and position that suits you.",
  },
  {
    step: "03",
    title: "Pick Builder & Design",
    description:
      "Select from our network of trusted builders and choose a floorplan and facade. Customise finishes to make it yours.",
  },
  {
    step: "04",
    title: "Build",
    description:
      "Your builder handles everything from approvals to construction. We keep you updated throughout the process.",
  },
  {
    step: "05",
    title: "Move In",
    description:
      "Settle on your brand new home, collect the keys, and start enjoying your new lifestyle in Moreton Bay.",
  },
];

const faqs = [
  {
    q: "What is a house and land package?",
    a: "A house and land package combines the purchase of a block of land with a contract to build a new home on it. The land and build are typically two separate contracts, which can offer stamp duty savings as you only pay stamp duty on the land component, not the finished house.",
  },
  {
    q: "Am I eligible for the QLD First Home Owner Grant?",
    a: "If you are an Australian citizen or permanent resident, aged 18 or over, and have never owned property in Australia before, you may be eligible for the $30,000 Queensland First Home Owner Grant. The property must be a new home valued under $750,000. Additional concessions on stamp duty may also apply.",
  },
  {
    q: "How long does it take to build a house and land package?",
    a: "Build times typically range from 6 to 12 months depending on the builder, design complexity, and weather conditions. From selecting your lot to moving in, the entire process usually takes 9 to 15 months including approvals and site preparation.",
  },
  {
    q: "Can I choose my own builder for a house and land package?",
    a: "In many cases, yes. While some estates have preferred builders, Thomson Property Group works with a wide network of reputable builders across the Moreton Bay Region. We can help you find the right builder for your budget and design preferences.",
  },
];

/* ------------------------------------------------------------------ */
/*  Page component                                                     */
/* ------------------------------------------------------------------ */

export default function HouseAndLandPage() {
  return (
      <main className="min-h-screen bg-white">
        {/* -------------------------------------------------------- */}
        {/*  1. Hero                                                  */}
        {/* -------------------------------------------------------- */}
        <section className="relative bg-gradient-to-br from-[#07BAD1] via-[#0698ab] to-[#9A65A8] text-white">
          <div className="absolute inset-0 bg-black/20" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-24 sm:py-32">
            <p className="text-sm font-semibold uppercase tracking-widest text-white/70 mb-3">
              House &amp; Land Packages
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight max-w-3xl">
              House &amp; Land Packages Across Moreton Bay
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-white/85 max-w-2xl leading-relaxed">
              Build your dream home in one of South East Queensland&apos;s
              fastest-growing regions. From Caboolture to Narangba, explore
              brand new house and land packages with fixed pricing and access to
              the $30,000 QLD First Home Owner Grant.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#register"
                className="inline-flex items-center px-6 py-3 bg-white text-[#07BAD1] font-semibold rounded-lg hover:bg-gray-50 transition-colors shadow-lg"
              >
                Register Your Interest
              </a>
              <Link
                href="/off-market"
                className="inline-flex items-center px-6 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors"
              >
                View Off-Market Properties
              </Link>
            </div>
          </div>
        </section>

        {/* -------------------------------------------------------- */}
        {/*  2. Why Buy H&L                                           */}
        {/* -------------------------------------------------------- */}
        <section className="py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
                Why Buy House &amp; Land?
              </h2>
              <p className="mt-4 text-lg text-[#9B9898] max-w-2xl mx-auto">
                Building a new home through a house and land package offers
                significant advantages for first home buyers and investors
                alike.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit) => (
                <div
                  key={benefit.title}
                  className="bg-gray-50 rounded-xl p-7 border border-gray-100 hover:shadow-md hover:border-[#07BAD1]/20 transition-all"
                >
                  <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-[#07BAD1]/10 text-[#07BAD1] mb-5">
                    {benefit.icon}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* -------------------------------------------------------- */}
        {/*  3. Suburbs                                               */}
        {/* -------------------------------------------------------- */}
        <section className="py-16 sm:py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
                House &amp; Land by Suburb
              </h2>
              <p className="mt-4 text-lg text-[#9B9898] max-w-2xl mx-auto">
                Explore available house and land packages across the Moreton Bay
                Region&apos;s most popular suburbs.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {suburbCards.map((card) => (
                <Link
                  key={card.slug}
                  href={`/house-and-land/${card.slug}`}
                  className="group bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg hover:border-[#07BAD1]/20 transition-all"
                >
                  <div className="h-3 bg-gradient-to-r from-[#07BAD1] to-[#9A65A8]" />
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-[#07BAD1] transition-colors">
                      {card.name}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-[#07BAD1]">
                      {card.priceRange}
                    </p>
                    <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                      {card.description}
                    </p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-xs font-medium text-[#9B9898] bg-gray-50 px-3 py-1 rounded-full">
                        {card.estates}
                      </span>
                      <span className="text-sm font-semibold text-[#07BAD1] group-hover:translate-x-1 transition-transform">
                        View &rarr;
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* -------------------------------------------------------- */}
        {/*  4. How It Works                                          */}
        {/* -------------------------------------------------------- */}
        <section className="py-16 sm:py-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
                How It Works
              </h2>
              <p className="mt-4 text-lg text-[#9B9898] max-w-2xl mx-auto">
                From choosing your location to collecting the keys, here&apos;s
                what the house and land journey looks like.
              </p>
            </div>
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-[#07BAD1]/20 hidden md:block" />
              <div className="space-y-10">
                {steps.map((s, i) => (
                  <div key={s.step} className="flex gap-6 md:gap-10">
                    <div className="flex-shrink-0 relative z-10">
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-sm ${
                          i === steps.length - 1
                            ? "bg-[#9A65A8]"
                            : "bg-[#07BAD1]"
                        }`}
                      >
                        {s.step}
                      </div>
                    </div>
                    <div className="pb-2">
                      <h3 className="text-xl font-bold text-gray-900">
                        {s.title}
                      </h3>
                      <p className="mt-2 text-gray-600 leading-relaxed">
                        {s.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* -------------------------------------------------------- */}
        {/*  5. First Home Buyer Info                                  */}
        {/* -------------------------------------------------------- */}
        <section className="py-16 sm:py-20 bg-gradient-to-br from-[#9A65A8]/5 to-[#07BAD1]/5">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
              <div className="h-2 bg-gradient-to-r from-[#9A65A8] to-[#07BAD1]" />
              <div className="p-8 sm:p-12">
                <span className="inline-block px-4 py-1.5 bg-[#9A65A8]/10 text-[#9A65A8] text-sm font-semibold rounded-full mb-6">
                  First Home Buyers
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                  Queensland First Home Buyer Benefits
                </h2>
                <div className="space-y-6 text-gray-600 leading-relaxed">
                  <div className="flex gap-4">
                    <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-[#07BAD1]/10 text-[#07BAD1] mt-0.5">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">
                        $30,000 First Home Owner Grant
                      </h3>
                      <p>
                        Available for brand new homes valued under $750,000.
                        Must be your first home in Australia and you must live in
                        the property as your principal place of residence for at
                        least 12 months.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-[#07BAD1]/10 text-[#07BAD1] mt-0.5">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">
                        Stamp Duty Concessions
                      </h3>
                      <p>
                        First home buyers may be eligible for stamp duty
                        concessions or exemptions in Queensland. For house and
                        land packages, stamp duty is typically only payable on
                        the land component, not the total package price.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-[#07BAD1]/10 text-[#07BAD1] mt-0.5">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">
                        Lower Deposit Requirements
                      </h3>
                      <p>
                        Combined with the First Home Owner Grant, some buyers
                        may qualify for a 5% deposit home loan. Speak to your
                        broker or lender about the First Home Guarantee scheme,
                        which allows eligible buyers to purchase with as little
                        as 5% deposit without paying Lenders Mortgage Insurance.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="mt-8">
                  <Link
                    href="/contact"
                    className="inline-flex items-center px-6 py-3 bg-[#9A65A8] text-white font-semibold rounded-lg hover:bg-[#7e4f8c] transition-colors shadow-md"
                  >
                    Talk to Us About Your Options
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* -------------------------------------------------------- */}
        {/*  6. Registration Form                                     */}
        {/* -------------------------------------------------------- */}
        <section id="register" className="py-16 sm:py-20">
          <div className="max-w-2xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
                Register Your Interest
              </h2>
              <p className="mt-4 text-lg text-[#9B9898] max-w-xl mx-auto">
                Tell us what you&apos;re looking for and we&apos;ll match you
                with suitable house and land options across the Moreton Bay
                Region.
              </p>
            </div>
            <form className="bg-gray-50 rounded-2xl p-8 sm:p-10 border border-gray-100 shadow-sm space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="firstName"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    First Name *
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#07BAD1] focus:ring-2 focus:ring-[#07BAD1]/20 outline-none transition-all text-gray-900"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label
                    htmlFor="lastName"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Last Name *
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#07BAD1] focus:ring-2 focus:ring-[#07BAD1]/20 outline-none transition-all text-gray-900"
                    placeholder="Smith"
                  />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#07BAD1] focus:ring-2 focus:ring-[#07BAD1]/20 outline-none transition-all text-gray-900"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Phone *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#07BAD1] focus:ring-2 focus:ring-[#07BAD1]/20 outline-none transition-all text-gray-900"
                    placeholder="0412 345 678"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="suburb"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Preferred Suburb
                </label>
                <select
                  id="suburb"
                  name="suburb"
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#07BAD1] focus:ring-2 focus:ring-[#07BAD1]/20 outline-none transition-all text-gray-900 bg-white"
                >
                  <option value="">Any / Not sure yet</option>
                  <option value="caboolture">Caboolture</option>
                  <option value="burpengary">Burpengary</option>
                  <option value="narangba">Narangba</option>
                  <option value="morayfield">Morayfield</option>
                </select>
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="budget"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Budget
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#07BAD1] focus:ring-2 focus:ring-[#07BAD1]/20 outline-none transition-all text-gray-900 bg-white"
                  >
                    <option value="">Select budget range</option>
                    <option value="under-500">Under $500,000</option>
                    <option value="500-600">$500,000 - $600,000</option>
                    <option value="600-700">$600,000 - $700,000</option>
                    <option value="700-plus">$700,000+</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="timeline"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Timeline
                  </label>
                  <select
                    id="timeline"
                    name="timeline"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#07BAD1] focus:ring-2 focus:ring-[#07BAD1]/20 outline-none transition-all text-gray-900 bg-white"
                  >
                    <option value="">Select timeline</option>
                    <option value="asap">As soon as possible</option>
                    <option value="1-3">1 - 3 months</option>
                    <option value="3-6">3 - 6 months</option>
                    <option value="6-12">6 - 12 months</option>
                    <option value="12-plus">12+ months</option>
                  </select>
                </div>
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Additional Notes
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={3}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#07BAD1] focus:ring-2 focus:ring-[#07BAD1]/20 outline-none transition-all text-gray-900 resize-none"
                  placeholder="Tell us about your requirements..."
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-[#07BAD1] text-white font-semibold rounded-lg hover:bg-[#0698ab] transition-colors shadow-md hover:shadow-lg text-base"
              >
                Register My Interest
              </button>
              <p className="text-xs text-[#9B9898] text-center">
                By submitting this form you agree to be contacted by Thomson
                Property Group regarding house and land opportunities.
              </p>
            </form>
          </div>
        </section>

        {/* -------------------------------------------------------- */}
        {/*  7. FAQ                                                    */}
        {/* -------------------------------------------------------- */}
        <section className="py-16 sm:py-20 bg-gray-50">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-10 text-center">
              House &amp; Land FAQs
            </h2>
            <div className="space-y-6">
              {faqs.map((faq) => (
                <details
                  key={faq.q}
                  className="group bg-white rounded-xl border border-gray-100 overflow-hidden"
                >
                  <summary className="flex items-center justify-between cursor-pointer px-6 py-5 text-lg font-semibold text-gray-900 hover:text-[#07BAD1] transition-colors">
                    {faq.q}
                    <svg
                      className="w-5 h-5 text-[#9B9898] group-open:rotate-180 transition-transform flex-shrink-0 ml-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </summary>
                  <div className="px-6 pb-5 text-gray-600 leading-relaxed">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* -------------------------------------------------------- */}
        {/*  Internal links                                            */}
        {/* -------------------------------------------------------- */}
        <section className="py-12 border-t border-gray-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Explore More
            </h3>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/off-market"
                className="inline-flex items-center px-5 py-2.5 bg-gray-50 text-gray-700 font-medium rounded-lg hover:bg-[#07BAD1]/5 hover:text-[#07BAD1] border border-gray-200 transition-colors"
              >
                Off-Market Properties &rarr;
              </Link>
              <Link
                href="/sell"
                className="inline-flex items-center px-5 py-2.5 bg-gray-50 text-gray-700 font-medium rounded-lg hover:bg-[#07BAD1]/5 hover:text-[#07BAD1] border border-gray-200 transition-colors"
              >
                Sell Your Property &rarr;
              </Link>
              <Link
                href="/suburbs/burpengary"
                className="inline-flex items-center px-5 py-2.5 bg-gray-50 text-gray-700 font-medium rounded-lg hover:bg-[#07BAD1]/5 hover:text-[#07BAD1] border border-gray-200 transition-colors"
              >
                Burpengary &rarr;
              </Link>
              <Link
                href="/suburbs/caboolture"
                className="inline-flex items-center px-5 py-2.5 bg-gray-50 text-gray-700 font-medium rounded-lg hover:bg-[#07BAD1]/5 hover:text-[#07BAD1] border border-gray-200 transition-colors"
              >
                Caboolture &rarr;
              </Link>
              <Link
                href="/blog"
                className="inline-flex items-center px-5 py-2.5 bg-gray-50 text-gray-700 font-medium rounded-lg hover:bg-[#07BAD1]/5 hover:text-[#07BAD1] border border-gray-200 transition-colors"
              >
                Blog &rarr;
              </Link>
            </div>
          </div>
        </section>

        {/* -------------------------------------------------------- */}
        {/*  8. CTA                                                    */}
        {/* -------------------------------------------------------- */}
        <CTASection
          title="Ready to Build Your New Home?"
          subtitle="Talk to Thomson Property Group about house and land packages in the Moreton Bay Region. We'll help you find the perfect location, lot, and builder."
          buttonText="Contact Us Today"
          buttonHref="/contact"
          variant="primary"
        />
      </main>
  );
}
