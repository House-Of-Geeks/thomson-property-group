import type { Metadata } from "next";
import Link from "next/link";
import AppraisalForm from "./AppraisalForm";

export const metadata: Metadata = {
  title:
    "Sell Your Property | Real Estate Agent Burpengary | Thomson Property Group",
  description:
    "Sell your house in Moreton Bay with a trusted real estate agent in Burpengary. Thomson Property Group offers free property appraisals, off-market sales, and proven results across Burpengary, Caboolture, Narangba & Morayfield.",
  alternates: {
    canonical: "https://www.thomsonpropertygroup.com.au/sell",
  },
};

const valueProps = [
  {
    icon: (
      <svg
        className="w-8 h-8 text-[#07BAD1]"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
    title: "Local Market Expertise",
    description:
      "We live and work in Moreton Bay. Our deep knowledge of suburbs like Burpengary, Caboolture, Narangba, and Morayfield means accurate pricing and the right strategy for your property.",
  },
  {
    icon: (
      <svg
        className="w-8 h-8 text-[#07BAD1]"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
        />
      </svg>
    ),
    title: "Off-Market Network",
    description:
      "Access our extensive database of pre-qualified buyers. Many of our properties sell before ever being publicly listed, saving you time and marketing costs.",
  },
  {
    icon: (
      <svg
        className="w-8 h-8 text-[#07BAD1]"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
    title: "Proven Track Record",
    description:
      "Our results speak for themselves. We consistently achieve strong sale prices and fast turnaround times for our clients across the Moreton Bay region.",
  },
  {
    icon: (
      <svg
        className="w-8 h-8 text-[#07BAD1]"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
        />
      </svg>
    ),
    title: "Transparent Communication",
    description:
      "You'll never be left guessing. We provide regular updates, honest feedback from buyers, and clear guidance at every stage of the selling process.",
  },
];

const processSteps = [
  {
    title: "Free Appraisal",
    description:
      "We visit your property, assess its features, and provide a detailed market appraisal based on recent comparable sales and current buyer demand in your area.",
  },
  {
    title: "Marketing Strategy",
    description:
      "Together we develop a tailored marketing plan, whether that's a full public campaign, off-market sale, or a combination. We recommend the approach that best suits your goals.",
  },
  {
    title: "Inspections & Offers",
    description:
      "We manage all inspections, open homes, and buyer enquiries. Every offer is presented promptly with our professional assessment to help you make informed decisions.",
  },
  {
    title: "Negotiation",
    description:
      "Our experienced negotiators work to achieve the best possible price and terms. We advocate for your interests throughout the entire negotiation process.",
  },
  {
    title: "Settlement",
    description:
      "We coordinate with solicitors, conveyancers, and all parties to ensure a smooth settlement. We're here to support you right through to handover.",
  },
];

const recentResults = [
  {
    suburb: "Burpengary",
    beds: 4,
    baths: 2,
    soldPrice: "$665,000",
    daysOnMarket: 12,
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=300&fit=crop",
  },
  {
    suburb: "Caboolture",
    beds: 3,
    baths: 1,
    soldPrice: "$520,000",
    daysOnMarket: 8,
    image: "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?w=400&h=300&fit=crop",
  },
  {
    suburb: "Narangba",
    beds: 4,
    baths: 2,
    soldPrice: "$735,000",
    daysOnMarket: 18,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=300&fit=crop",
  },
  {
    suburb: "Morayfield",
    beds: 3,
    baths: 2,
    soldPrice: "$545,000",
    daysOnMarket: 14,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=300&fit=crop",
  },
];

const faqs = [
  {
    question: "What are real estate agent fees in Queensland?",
    answer:
      "In Queensland, real estate agent commissions are not fixed by law and are negotiable. Fees typically range from 2% to 3.5% of the sale price, depending on the property value and services provided. At Thomson Property Group, we offer competitive, transparent fee structures with no hidden costs. We\u2019ll discuss our fees upfront during your free appraisal.",
  },
  {
    question: "How long does it take to sell a property in Moreton Bay?",
    answer:
      "The average time to sell in the Moreton Bay region currently ranges from 14 to 45 days, depending on the suburb, property type, and pricing strategy. Well-priced properties in high-demand suburbs like Burpengary and Narangba often sell faster. Off-market sales through our buyer database can be even quicker.",
  },
  {
    question: "What's the difference between off-market and open market?",
    answer:
      "An open market sale involves publicly listing your property on portals like realestate.com.au and Domain, with signage, open homes, and advertising. An off-market sale is conducted privately through the agent\u2019s buyer network without public advertising. Off-market suits sellers who value privacy, speed, and lower costs, while open market typically generates maximum exposure.",
  },
  {
    question: "What's included when I list with Thomson Property Group?",
    answer:
      "Our service includes a comprehensive market appraisal, professional photography, floor plans, copywriting, online and print marketing (for public listings), buyer database matching, inspection management, negotiation, and full support through to settlement. We tailor the package to your property and goals.",
  },
  {
    question: "How does the free property appraisal work?",
    answer:
      "Request an appraisal through our form or by calling us. We\u2019ll arrange a convenient time to visit your property, assess its condition, features, and improvements, then prepare a detailed report with a recommended price range based on recent comparable sales and current market conditions. The appraisal is completely free with no obligation.",
  },
];

export default function SellPage() {
  return (
    <main>
      {/* ------------------------------------------------------------------ */}
      {/* HERO */}
      {/* ------------------------------------------------------------------ */}
      <section className="relative bg-gradient-to-br from-[#07BAD1] to-[#9A65A8] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 md:py-28 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight max-w-4xl mx-auto">
            Sell Your Property for the Best Possible Price
          </h1>
          <p className="mt-6 text-lg md:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
            Thomson Property Group is your trusted local{" "}
            <Link
              href="/suburbs/burpengary"
              className="underline hover:text-white transition-colors"
            >
              Burpengary
            </Link>{" "}
            real estate agent. We combine deep local knowledge, a proven sales
            process, and an extensive buyer network to achieve outstanding
            results for Moreton Bay sellers.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#appraisal"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-white text-[#07BAD1] font-semibold rounded-lg hover:bg-white/90 transition-colors shadow-lg"
            >
              Get a Free Appraisal
            </a>
            <a
              href="tel:0421992381"
              className="inline-flex items-center justify-center px-8 py-3.5 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors"
            >
              Call 0421 992 381
            </a>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* WHY CHOOSE THOMSON */}
      {/* ------------------------------------------------------------------ */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center">
            Why Choose Thomson Property Group
          </h2>
          <p className="mt-4 text-gray-600 text-center max-w-xl mx-auto">
            Selling your home is one of the biggest financial decisions
            you&apos;ll make. Here&apos;s why Moreton Bay sellers trust us.
          </p>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {valueProps.map((prop) => (
              <div key={prop.title} className="text-center">
                <div className="w-16 h-16 bg-[#07BAD1]/10 rounded-2xl flex items-center justify-center mx-auto">
                  {prop.icon}
                </div>
                <h3 className="mt-5 text-lg font-semibold text-gray-900">
                  {prop.title}
                </h3>
                <p className="mt-2 text-gray-600 text-sm leading-relaxed">
                  {prop.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* OUR PROCESS - VERTICAL TIMELINE */}
      {/* ------------------------------------------------------------------ */}
      <section className="bg-gray-50 py-16 md:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center">
            Our Selling Process
          </h2>
          <p className="mt-4 text-gray-600 text-center max-w-xl mx-auto">
            A clear, straightforward process designed to achieve the best
            outcome for you.
          </p>

          <div className="mt-12 relative">
            {/* Timeline line */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-[#07BAD1]/20 hidden sm:block" />

            <div className="space-y-8">
              {processSteps.map((step, index) => (
                <div key={step.title} className="relative flex gap-6">
                  {/* Timeline dot */}
                  <div className="hidden sm:flex shrink-0 w-12 h-12 rounded-full bg-[#07BAD1] text-white items-center justify-center text-lg font-bold z-10">
                    {index + 1}
                  </div>
                  {/* Content */}
                  <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex-1">
                    <div className="flex items-center gap-3 sm:block">
                      <span className="sm:hidden w-8 h-8 rounded-full bg-[#07BAD1] text-white flex items-center justify-center text-sm font-bold shrink-0">
                        {index + 1}
                      </span>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {step.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* OFF-MARKET OPTION */}
      {/* ------------------------------------------------------------------ */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-gradient-to-br from-[#9A65A8]/10 to-[#07BAD1]/10 rounded-2xl p-8 md:p-12 lg:flex lg:items-center lg:gap-12">
            <div className="lg:flex-1">
              <span className="inline-block px-3 py-1 bg-[#9A65A8]/10 text-[#9A65A8] text-sm font-semibold rounded-full">
                Private Sale Option
              </span>
              <h2 className="mt-4 text-3xl md:text-4xl font-bold text-gray-900">
                Sell Off-Market
              </h2>
              <p className="mt-4 text-gray-600 leading-relaxed">
                Not every property needs a public campaign. Our off-market
                service connects your property directly with pre-qualified buyers
                from our extensive database. No advertising costs, no open
                homes, no public disruption. Ideal for sellers who value privacy
                or want a faster, more discreet sale.
              </p>
              <div className="mt-6 flex flex-col sm:flex-row gap-4">
                <Link
                  href="/off-market"
                  className="inline-flex items-center justify-center px-6 py-3 bg-[#9A65A8] text-white font-semibold rounded-lg hover:bg-[#9A65A8]/90 transition-colors"
                >
                  Learn About Off-Market Sales
                </Link>
                <Link
                  href="/blog/what-is-off-market-property-sale"
                  className="inline-flex items-center justify-center px-6 py-3 border-2 border-[#9A65A8] text-[#9A65A8] font-semibold rounded-lg hover:bg-[#9A65A8]/5 transition-colors"
                >
                  Read Our Guide
                </Link>
              </div>
            </div>
            <div className="mt-8 lg:mt-0 lg:w-80 shrink-0">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-semibold text-gray-900">
                  Off-Market Benefits
                </h3>
                <ul className="mt-4 space-y-3">
                  {[
                    "No advertising costs",
                    "No open homes",
                    "Complete privacy",
                    "Pre-qualified buyers",
                    "Faster settlement",
                  ].map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-center gap-2 text-sm text-gray-600"
                    >
                      <svg
                        className="w-5 h-5 text-[#07BAD1] shrink-0"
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
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* RECENT RESULTS */}
      {/* ------------------------------------------------------------------ */}
      <section className="bg-gray-50 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center">
            Properties Recently Sold
          </h2>
          <p className="mt-4 text-gray-600 text-center max-w-xl mx-auto">
            A snapshot of recent results achieved for our sellers across the
            Moreton Bay region.
          </p>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recentResults.map((result, index) => (
              <div
                key={index}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm"
              >
                {/* Property Image */}
                <div className="h-36 relative">
                  <img
                    src={result.image}
                    alt={`Recently sold property in ${result.suburb}`}
                    className="w-full h-36 object-cover"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 bg-red-500 text-white text-xs font-bold rounded-full uppercase">
                    Sold
                  </span>
                </div>
                <div className="p-5">
                  <p className="text-lg font-bold text-gray-900">
                    {result.suburb}
                  </p>
                  <div className="mt-1 flex items-center gap-3 text-sm text-gray-600">
                    <span>{result.beds} Bed</span>
                    <span className="text-gray-300">|</span>
                    <span>{result.baths} Bath</span>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <p className="text-lg font-bold text-[#07BAD1]">
                      {result.soldPrice}
                    </p>
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                      {result.daysOnMarket} days
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/sold"
              className="inline-flex items-center justify-center px-6 py-3 bg-[#07BAD1] text-white font-semibold rounded-lg hover:bg-[#07BAD1]/90 transition-colors"
            >
              View All Sold Properties
            </Link>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* APPRAISAL FORM */}
      {/* ------------------------------------------------------------------ */}
      <section id="appraisal" className="py-16 md:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center">
            Get a Free Property Appraisal
          </h2>
          <p className="mt-4 text-gray-600 text-center max-w-xl mx-auto">
            Find out what your property is worth in today&apos;s market. No
            obligation, no pressure, just honest local expertise.
          </p>
          <div className="mt-10">
            <AppraisalForm />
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
            Common questions about selling your property in Moreton Bay.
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
      {/* CTA */}
      {/* ------------------------------------------------------------------ */}
      <section className="bg-gradient-to-br from-[#07BAD1] to-[#9A65A8] text-white py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold">
            Ready to Get Started?
          </h2>
          <p className="mt-4 text-lg text-white/90 max-w-2xl mx-auto">
            Whether you&apos;re ready to sell now or just exploring your
            options, we&apos;re here to help. Get in touch for a no-obligation
            chat about your property.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-white text-[#07BAD1] font-semibold rounded-lg hover:bg-white/90 transition-colors shadow-lg"
            >
              Contact Us
            </Link>
            <Link
              href="/blog/how-to-choose-real-estate-agent-queensland"
              className="inline-flex items-center justify-center px-8 py-3.5 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors"
            >
              How to Choose an Agent
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
