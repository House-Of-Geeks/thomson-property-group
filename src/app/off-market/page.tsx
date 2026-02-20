import type { Metadata } from "next";
import Link from "next/link";
import OffMarketRegistrationForm from "./OffMarketRegistrationForm";

export const metadata: Metadata = {
  title: "Off-Market Properties Moreton Bay | Thomson Property Group",
  description:
    "Access exclusive off market properties Brisbane before they hit the public market. Off market property sales in Burpengary, Caboolture, Narangba & Morayfield. Register for priority access with Thomson Property Group.",
  alternates: {
    canonical: "https://www.thomsonpropertygroup.com.au/off-market",
  },
};

const properties = [
  {
    suburb: "Burpengary",
    suburbSlug: "/suburbs/burpengary",
    beds: 4,
    baths: 2,
    land: "650m\u00B2",
    price: "$620K\u2013$660K",
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&h=300&fit=crop",
  },
  {
    suburb: "Caboolture",
    suburbSlug: "/suburbs/caboolture",
    beds: 3,
    baths: 2,
    land: "480m\u00B2",
    price: "$530K\u2013$560K",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=300&fit=crop",
  },
  {
    suburb: "Narangba",
    suburbSlug: "/suburbs/narangba",
    beds: 5,
    baths: 3,
    land: "800m\u00B2",
    price: "$750K\u2013$810K",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=300&fit=crop",
  },
  {
    suburb: "Morayfield",
    suburbSlug: "/suburbs/morayfield",
    beds: 4,
    baths: 2,
    land: "550m\u00B2",
    price: "$580K\u2013$620K",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=600&h=300&fit=crop",
  },
];

const faqs = [
  {
    question: "What is an off-market property?",
    answer:
      "An off-market property is one that is available for sale but not publicly advertised on portals like realestate.com.au or Domain. These properties are sold privately through an agent\u2019s network, giving registered buyers exclusive early access before the wider market knows about them.",
  },
  {
    question: "How do I access off-market properties?",
    answer:
      "Simply register your buying criteria with Thomson Property Group using the form on this page. Once we understand your budget, preferred suburbs, and property requirements, we\u2019ll match you with suitable off-market listings as they become available and contact you directly.",
  },
  {
    question: "Are off-market properties priced differently?",
    answer:
      "Off-market properties are generally priced at fair market value. Because there is less competition and no public auction pressure, buyers can sometimes negotiate more favourable terms. Sellers benefit from reduced marketing costs, which can also influence pricing.",
  },
  {
    question: "What is the buying process for off-market properties?",
    answer:
      "Once we match you with a property, you\u2019ll receive details and arrange a private inspection. If you\u2019re interested, you submit an offer directly through us. The process is typically faster and more straightforward than a traditional public sale, with fewer competing buyers.",
  },
  {
    question: "What are the advantages of buying off-market?",
    answer:
      "Key advantages include exclusive early access before public listing, less competition from other buyers, more time for due diligence, the ability to negotiate directly without auction pressure, and access to properties you simply wouldn\u2019t find on public portals.",
  },
  {
    question: "How does Thomson Property Group help with off-market sales?",
    answer:
      "We maintain an extensive database of buyers and sellers across the Moreton Bay region. Our local expertise in suburbs like Burpengary, Caboolture, Narangba, and Morayfield means we can match the right buyers with the right properties quickly and discreetly. We handle the entire process from matching through to settlement.",
  },
];

export default function OffMarketPage() {
  return (
    <main>
      {/* ------------------------------------------------------------------ */}
      {/* HERO */}
      {/* ------------------------------------------------------------------ */}
      <section className="relative bg-gradient-to-br from-[#07BAD1] to-[#9A65A8] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 md:py-28 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight max-w-4xl mx-auto">
            Access Properties Before They Hit the Market
          </h1>
          <p className="mt-6 text-lg md:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
            Off-market properties are sold privately, without public advertising.
            Register with Thomson Property Group to receive exclusive access to
            homes across the Moreton Bay region before anyone else.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#register"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-white text-[#07BAD1] font-semibold rounded-lg hover:bg-white/90 transition-colors shadow-lg"
            >
              Register for Access
            </a>
            <Link
              href="/blog/what-is-off-market-property-sale"
              className="inline-flex items-center justify-center px-8 py-3.5 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* HOW IT WORKS */}
      {/* ------------------------------------------------------------------ */}
      <section className="bg-gray-50 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center">
            How It Works
          </h2>
          <p className="mt-4 text-gray-600 text-center max-w-xl mx-auto">
            Getting access to off-market properties is simple. Three steps and
            you&apos;re in.
          </p>

          <div className="mt-12 grid md:grid-cols-3 gap-8">
            {[
              {
                step: 1,
                title: "Register Your Criteria",
                description:
                  "Tell us your budget, preferred suburbs, property type, and must-haves. We'll add you to our priority buyer database.",
              },
              {
                step: 2,
                title: "Get Matched",
                description:
                  "When a property matching your criteria becomes available off-market, we'll contact you immediately with full details.",
              },
              {
                step: 3,
                title: "Inspect & Offer",
                description:
                  "Arrange a private inspection at a time that suits you. If it's the right fit, submit your offer before it goes public.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 text-center"
              >
                <div className="w-14 h-14 rounded-full bg-[#07BAD1] text-white flex items-center justify-center text-2xl font-bold mx-auto">
                  {item.step}
                </div>
                <h3 className="mt-5 text-xl font-semibold text-gray-900">
                  {item.title}
                </h3>
                <p className="mt-3 text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* CURRENT AVAILABILITY */}
      {/* ------------------------------------------------------------------ */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center">
            Current Off-Market Opportunities
          </h2>
          <p className="mt-4 text-gray-600 text-center max-w-2xl mx-auto">
            We currently have exclusive off-market opportunities across the
            Moreton Bay region. Register your interest to receive full details
            and arrange a private inspection.
          </p>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {properties.map((property) => (
              <div
                key={property.suburb}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                {/* Property image */}
                <img
                  src={property.image}
                  alt={`Off-market property in ${property.suburb}`}
                  className="w-full h-40 object-cover"
                />
                <div className="p-5">
                  <Link
                    href={property.suburbSlug}
                    className="text-lg font-semibold text-gray-900 hover:text-[#07BAD1] transition-colors"
                  >
                    {property.suburb}
                  </Link>
                  <div className="mt-2 flex items-center gap-3 text-sm text-gray-600">
                    <span>{property.beds} Bed</span>
                    <span className="text-gray-300">|</span>
                    <span>{property.baths} Bath</span>
                    <span className="text-gray-300">|</span>
                    <span>{property.land}</span>
                  </div>
                  <p className="mt-3 text-lg font-bold text-[#07BAD1]">
                    {property.price}
                  </p>
                  <a
                    href="#register"
                    className="mt-4 block w-full text-center py-2.5 bg-[#07BAD1] text-white text-sm font-semibold rounded-lg hover:bg-[#07BAD1]/90 transition-colors"
                  >
                    Register Interest
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* WHY OFF-MARKET */}
      {/* ------------------------------------------------------------------ */}
      <section className="bg-gray-50 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center">
            Why Off-Market?
          </h2>
          <p className="mt-4 text-gray-600 text-center max-w-xl mx-auto">
            Off-market sales benefit both buyers and sellers. Here&apos;s how.
          </p>

          <div className="mt-12 grid md:grid-cols-2 gap-10">
            {/* Buyers */}
            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
              <h3 className="text-2xl font-bold text-[#07BAD1]">For Buyers</h3>
              <ul className="mt-6 space-y-4">
                {[
                  {
                    title: "Exclusive Access",
                    text: "See properties before they appear on public portals. Get first access to homes that may never be publicly listed.",
                  },
                  {
                    title: "Less Competition",
                    text: "Without public advertising, fewer buyers know about the property. This means less pressure and more room to negotiate.",
                  },
                  {
                    title: "First-Mover Advantage",
                    text: "Being among the first to inspect and offer gives you a significant edge, especially in a competitive market like Moreton Bay.",
                  },
                ].map((benefit) => (
                  <li key={benefit.title}>
                    <p className="font-semibold text-gray-900">
                      {benefit.title}
                    </p>
                    <p className="mt-1 text-gray-600 text-sm leading-relaxed">
                      {benefit.text}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Sellers */}
            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
              <h3 className="text-2xl font-bold text-[#9A65A8]">
                For Sellers
              </h3>
              <ul className="mt-6 space-y-4">
                {[
                  {
                    title: "Privacy",
                    text: "Sell without neighbours, colleagues, or the public knowing your property is on the market. Ideal for sensitive situations.",
                  },
                  {
                    title: "Speed",
                    text: "Access our database of pre-qualified, ready-to-buy purchasers. Many off-market sales settle faster than traditional campaigns.",
                  },
                  {
                    title: "Less Disruption",
                    text: "No open homes, no constant inspections, no advertising costs. Sell on your terms with minimal impact on your daily life.",
                  },
                ].map((benefit) => (
                  <li key={benefit.title}>
                    <p className="font-semibold text-gray-900">
                      {benefit.title}
                    </p>
                    <p className="mt-1 text-gray-600 text-sm leading-relaxed">
                      {benefit.text}
                    </p>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <Link
                  href="/sell"
                  className="text-[#9A65A8] font-semibold hover:underline"
                >
                  Learn about selling with Thomson &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* REGISTRATION FORM */}
      {/* ------------------------------------------------------------------ */}
      <section id="register" className="py-16 md:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center">
            Register for Off-Market Access
          </h2>
          <p className="mt-4 text-gray-600 text-center max-w-xl mx-auto">
            Fill in your details and preferences below. We&apos;ll contact you
            as soon as a matching property becomes available.
          </p>
          <div className="mt-10">
            <OffMarketRegistrationForm />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* FAQ */}
      {/* ------------------------------------------------------------------ */}
      <section className="bg-gray-50 py-16 md:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-gray-600 text-center">
            Everything you need to know about off-market property sales.
          </p>

          <div className="mt-10 space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group bg-white rounded-xl border border-gray-200 shadow-sm"
              >
                <summary className="flex items-center justify-between cursor-pointer px-6 py-5 text-gray-900 font-semibold list-none">
                  {faq.question}
                  <span className="ml-4 shrink-0 text-[#07BAD1] transition-transform group-open:rotate-45 text-2xl leading-none">
                    +
                  </span>
                </summary>
                <div className="px-6 pb-5 text-gray-600 leading-relaxed">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* CTA - SELLERS */}
      {/* ------------------------------------------------------------------ */}
      <section className="bg-gradient-to-br from-[#9A65A8] to-[#07BAD1] text-white py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold">
            Thinking of Selling Off-Market?
          </h2>
          <p className="mt-4 text-lg text-white/90 max-w-2xl mx-auto">
            Sell your property privately with no advertising costs, no open
            homes, and access to our database of pre-qualified buyers across
            Moreton Bay.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/sell"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-white text-[#9A65A8] font-semibold rounded-lg hover:bg-white/90 transition-colors shadow-lg"
            >
              Sell With Us
            </Link>
            <Link
              href="/house-and-land"
              className="inline-flex items-center justify-center px-8 py-3.5 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors"
            >
              House &amp; Land Packages
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
