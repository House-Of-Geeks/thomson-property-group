import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CTASection from "@/components/CTASection";

/* ------------------------------------------------------------------ */
/*  H&L suburb data                                                    */
/* ------------------------------------------------------------------ */

interface Estate {
  name: string;
  lotSizes: string;
  priceRange: string;
  features: string[];
}

interface HLSuburbData {
  name: string;
  postcode: string;
  description: string;
  heroText: string;
  estates: Estate[];
  otherHLSuburbs: { name: string; slug: string }[];
  medianHouse: string;
  priceFrom: string;
}

const hlSuburbs: Record<string, HLSuburbData> = {
  caboolture: {
    name: "Caboolture",
    postcode: "4510",
    description:
      "Caboolture offers some of the most affordable house and land packages in the Moreton Bay Region. With direct train access to Brisbane, a major hospital, and extensive amenities, Caboolture is the top choice for first home buyers looking to maximise the QLD $30,000 First Home Owner Grant.",
    heroText:
      "Build your brand new home in Caboolture from just $480,000. Take advantage of the $30,000 QLD First Home Owner Grant and enjoy fixed-price new builds close to schools, shops, and transport.",
    medianHouse: "$580,000",
    priceFrom: "$480,000",
    estates: [
      {
        name: "Riverview Estate",
        lotSizes: "300m\u00B2 - 600m\u00B2",
        priceRange: "$480,000 - $580,000",
        features: [
          "Walking distance to Caboolture train station",
          "Parks and playground within the estate",
          "Multiple builder options available",
          "3 and 4 bedroom designs",
        ],
      },
      {
        name: "Elara",
        lotSizes: "350m\u00B2 - 550m\u00B2",
        priceRange: "$500,000 - $620,000",
        features: [
          "Close to Caboolture Hospital",
          "Landscaped streetscapes and green corridors",
          "NBN connected",
          "Near major shopping centres",
        ],
      },
      {
        name: "Brookhaven",
        lotSizes: "400m\u00B2 - 700m\u00B2",
        priceRange: "$510,000 - $650,000",
        features: [
          "Larger lot sizes for families",
          "Bushland backdrop and walking trails",
          "Close to St Columban's College",
          "Community park and BBQ area",
        ],
      },
    ],
    otherHLSuburbs: [
      { name: "Burpengary", slug: "burpengary" },
      { name: "Narangba", slug: "narangba" },
      { name: "Morayfield", slug: "morayfield" },
    ],
  },
  burpengary: {
    name: "Burpengary",
    postcode: "4505",
    description:
      "Burpengary house and land packages offer the perfect balance of value and lifestyle. With train access to Brisbane CBD, quality schools, and a growing retail precinct, Burpengary is ideal for families wanting a modern new home in a well-connected community.",
    heroText:
      "New house and land packages in Burpengary from $530,000. Enjoy modern living with train access, top schools, and the $30,000 QLD First Home Owner Grant on eligible purchases.",
    medianHouse: "$650,000",
    priceFrom: "$530,000",
    estates: [
      {
        name: "The Meadows",
        lotSizes: "350m\u00B2 - 550m\u00B2",
        priceRange: "$530,000 - $650,000",
        features: [
          "Minutes from Burpengary train station",
          "Adjacent to Burpengary Meadows State School",
          "Modern streetscapes with wide footpaths",
          "3 and 4 bedroom single-storey designs",
        ],
      },
      {
        name: "Parkview",
        lotSizes: "400m\u00B2 - 650m\u00B2",
        priceRange: "$560,000 - $700,000",
        features: [
          "Bordering nature reserve and creek corridor",
          "Larger blocks available for dual living",
          "Short drive to Bruce Highway access",
          "Estate playground and dog park",
        ],
      },
    ],
    otherHLSuburbs: [
      { name: "Caboolture", slug: "caboolture" },
      { name: "Narangba", slug: "narangba" },
      { name: "Morayfield", slug: "morayfield" },
    ],
  },
  narangba: {
    name: "Narangba",
    postcode: "4504",
    description:
      "Narangba is one of Moreton Bay's premier family suburbs and house and land packages here are highly sought after. With top-rated school zones, leafy surroundings, and modern estate designs, Narangba delivers quality living in a semi-rural setting with city convenience.",
    heroText:
      "Premium house and land packages in Narangba from $580,000. Build in one of Moreton Bay's most desirable school catchments with access to bushland trails and Brisbane commuter rail.",
    medianHouse: "$720,000",
    priceFrom: "$580,000",
    estates: [
      {
        name: "Narangba Heights",
        lotSizes: "400m\u00B2 - 700m\u00B2",
        priceRange: "$580,000 - $740,000",
        features: [
          "Within Narangba Valley State High School zone",
          "Elevated lots with scenic views",
          "Bushland walking trails from your doorstep",
          "Premium builder partnerships",
        ],
      },
      {
        name: "Harris Crossing",
        lotSizes: "450m\u00B2 - 800m\u00B2",
        priceRange: "$620,000 - $780,000",
        features: [
          "Generous lot sizes for larger homes",
          "Creek-side parklands",
          "Close to Narangba train station",
          "4 and 5 bedroom luxury designs available",
        ],
      },
    ],
    otherHLSuburbs: [
      { name: "Burpengary", slug: "burpengary" },
      { name: "Caboolture", slug: "caboolture" },
      { name: "Morayfield", slug: "morayfield" },
    ],
  },
  morayfield: {
    name: "Morayfield",
    postcode: "4506",
    description:
      "Morayfield is experiencing a building boom with multiple new estates delivering house and land packages for every budget. Anchored by the Morayfield Shopping Centre and with excellent road and rail connections, Morayfield is a smart choice for new home buyers and investors.",
    heroText:
      "House and land packages in Morayfield from $500,000. Build new in one of Moreton Bay's fastest-growing suburbs, close to major shopping, hospital access, and the train line.",
    medianHouse: "$600,000",
    priceFrom: "$500,000",
    estates: [
      {
        name: "The Surrounds",
        lotSizes: "300m\u00B2 - 500m\u00B2",
        priceRange: "$500,000 - $590,000",
        features: [
          "Walking distance to Morayfield Shopping Centre",
          "Compact lots ideal for low-maintenance living",
          "Multiple display homes open for viewing",
          "First home buyer friendly pricing",
        ],
      },
      {
        name: "Fernbrooke Ridge",
        lotSizes: "375m\u00B2 - 600m\u00B2",
        priceRange: "$520,000 - $640,000",
        features: [
          "Established estate with community facilities",
          "Close to Morayfield train station",
          "Sports fields and parks on-site",
          "3 and 4 bedroom options",
        ],
      },
      {
        name: "Capestone",
        lotSizes: "350m\u00B2 - 700m\u00B2",
        priceRange: "$530,000 - $680,000",
        features: [
          "Lake and parkland centrepiece",
          "Award-winning master-planned community",
          "Walking and cycling paths throughout",
          "Premium builder selection",
        ],
      },
      {
        name: "Sovereign Pocket",
        lotSizes: "400m\u00B2 - 650m\u00B2",
        priceRange: "$510,000 - $650,000",
        features: [
          "Boutique estate with limited lots",
          "Close to local schools",
          "Quiet, family-friendly streetscapes",
          "Near Caboolture Hospital",
        ],
      },
    ],
    otherHLSuburbs: [
      { name: "Caboolture", slug: "caboolture" },
      { name: "Burpengary", slug: "burpengary" },
      { name: "Narangba", slug: "narangba" },
    ],
  },
};

/* ------------------------------------------------------------------ */
/*  Static params & metadata                                           */
/* ------------------------------------------------------------------ */

export function generateStaticParams() {
  return Object.keys(hlSuburbs).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = hlSuburbs[slug];
  if (!data)
    return { title: "House & Land Not Found | Thomson Property Group" };

  return {
    title: `House and Land Packages ${data.name} | Land for Sale ${data.name} | Thomson Property Group`,
    description: `Explore house and land packages in ${data.name} ${data.postcode}. New homes from ${data.priceFrom} with QLD $30K First Home Owner Grant. Fixed pricing, trusted builders. Thomson Property Group.`,
    openGraph: {
      title: `House and Land Packages ${data.name} | Thomson Property Group`,
      description: `New house and land packages in ${data.name} from ${data.priceFrom}. ${data.estates.length} estates with lots available now.`,
    },
    alternates: {
      canonical: `https://www.thomsonpropertygroup.com.au/house-and-land/${slug}`,
    },
  };
}

/* ------------------------------------------------------------------ */
/*  Page component                                                     */
/* ------------------------------------------------------------------ */

export default async function HouseAndLandSuburbPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = hlSuburbs[slug];
  if (!data) notFound();

  return (
      <main className="min-h-screen bg-white">
        {/* -------------------------------------------------------- */}
        {/*  Hero                                                     */}
        {/* -------------------------------------------------------- */}
        <section className="relative bg-gradient-to-br from-[#07BAD1] via-[#0698ab] to-[#9A65A8] text-white">
          <div className="absolute inset-0 bg-black/20" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-24 sm:py-32">
            <p className="text-sm font-semibold uppercase tracking-widest text-white/70 mb-3">
              House &amp; Land &middot; {data.postcode}
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight max-w-3xl">
              House &amp; Land Packages in {data.name}
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-white/85 max-w-2xl leading-relaxed">
              {data.heroText}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#register"
                className="inline-flex items-center px-6 py-3 bg-white text-[#07BAD1] font-semibold rounded-lg hover:bg-gray-50 transition-colors shadow-lg"
              >
                Register Your Interest
              </a>
              <Link
                href={`/suburbs/${slug}`}
                className="inline-flex items-center px-6 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors"
              >
                About {data.name}
              </Link>
            </div>
          </div>
        </section>

        {/* -------------------------------------------------------- */}
        {/*  Quick stats                                              */}
        {/* -------------------------------------------------------- */}
        <section className="py-10 bg-gray-50 border-b border-gray-100">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <p className="text-2xl font-bold text-[#07BAD1]">
                  {data.priceFrom}
                </p>
                <p className="text-sm text-[#9B9898] font-medium mt-1">
                  Packages From
                </p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[#07BAD1]">
                  {data.estates.length}
                </p>
                <p className="text-sm text-[#9B9898] font-medium mt-1">
                  Active Estates
                </p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[#07BAD1]">
                  {data.medianHouse}
                </p>
                <p className="text-sm text-[#9B9898] font-medium mt-1">
                  Median House Price
                </p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[#9A65A8]">$30,000</p>
                <p className="text-sm text-[#9B9898] font-medium mt-1">
                  QLD FHOG Available
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* -------------------------------------------------------- */}
        {/*  About this suburb for H&L                                */}
        {/* -------------------------------------------------------- */}
        <section className="py-16 sm:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              Why Build in {data.name}?
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              {data.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={`/suburbs/${slug}`}
                className="text-sm font-medium text-[#07BAD1] hover:text-[#0698ab] underline underline-offset-4 transition-colors"
              >
                Full {data.name} suburb guide
              </Link>
              <span className="text-[#9B9898]">&middot;</span>
              <Link
                href="/off-market"
                className="text-sm font-medium text-[#07BAD1] hover:text-[#0698ab] underline underline-offset-4 transition-colors"
              >
                Off-market properties
              </Link>
              <span className="text-[#9B9898]">&middot;</span>
              <Link
                href="/sell"
                className="text-sm font-medium text-[#07BAD1] hover:text-[#0698ab] underline underline-offset-4 transition-colors"
              >
                Selling in {data.name}?
              </Link>
            </div>
          </div>
        </section>

        {/* -------------------------------------------------------- */}
        {/*  Estate listings                                          */}
        {/* -------------------------------------------------------- */}
        <section className="py-16 sm:py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
                Available Estates in {data.name}
              </h2>
              <p className="mt-4 text-lg text-[#9B9898] max-w-2xl mx-auto">
                Browse current house and land opportunities across{" "}
                {data.estates.length} estates in {data.name}.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {data.estates.map((estate) => (
                <div
                  key={estate.name}
                  className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-shadow"
                >
                  <div className="h-3 bg-gradient-to-r from-[#07BAD1] to-[#9A65A8]" />
                  <div className="p-7">
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <h3 className="text-xl font-bold text-gray-900">
                        {estate.name}
                      </h3>
                      <span className="flex-shrink-0 text-sm font-semibold text-[#07BAD1] bg-[#07BAD1]/10 px-3 py-1 rounded-full">
                        {estate.priceRange}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 mb-5">
                      <span className="text-sm text-[#9B9898]">
                        <span className="font-semibold text-gray-700">
                          Lot sizes:
                        </span>{" "}
                        {estate.lotSizes}
                      </span>
                    </div>
                    <ul className="space-y-3">
                      {estate.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <span className="flex-shrink-0 w-5 h-5 flex items-center justify-center rounded-full bg-[#07BAD1]/10 text-[#07BAD1] mt-0.5">
                            <svg
                              className="w-3.5 h-3.5"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth={2.5}
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                          </span>
                          <span className="text-sm text-gray-600">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6">
                      <a
                        href="#register"
                        className="inline-flex items-center px-5 py-2.5 bg-[#07BAD1] text-white text-sm font-semibold rounded-lg hover:bg-[#0698ab] transition-colors"
                      >
                        Enquire About {estate.name}
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* -------------------------------------------------------- */}
        {/*  First Home Buyer banner                                   */}
        {/* -------------------------------------------------------- */}
        <section className="py-16 sm:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="bg-gradient-to-br from-[#9A65A8]/5 to-[#07BAD1]/5 rounded-2xl border border-[#9A65A8]/10 p-8 sm:p-12 text-center">
              <span className="inline-block px-4 py-1.5 bg-[#9A65A8]/10 text-[#9A65A8] text-sm font-semibold rounded-full mb-4">
                First Home Buyers
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                Eligible for $30,000 QLD First Home Owner Grant
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed mb-6">
                Many of our {data.name} house and land packages fall within the
                $750,000 threshold for the Queensland First Home Owner Grant.
                Combined with stamp duty concessions on the land component, first
                home buyers can save tens of thousands.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  href="/house-and-land#register"
                  className="inline-flex items-center px-6 py-3 bg-[#9A65A8] text-white font-semibold rounded-lg hover:bg-[#7e4f8c] transition-colors shadow-md"
                >
                  Learn More About Grants
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center px-6 py-3 border-2 border-[#9A65A8] text-[#9A65A8] font-semibold rounded-lg hover:bg-[#9A65A8]/5 transition-colors"
                >
                  Talk to an Agent
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* -------------------------------------------------------- */}
        {/*  Registration form                                        */}
        {/* -------------------------------------------------------- */}
        <section id="register" className="py-16 sm:py-20 bg-gray-50">
          <div className="max-w-2xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
                Register for {data.name} House &amp; Land
              </h2>
              <p className="mt-4 text-lg text-[#9B9898] max-w-xl mx-auto">
                Get first access to new lot releases and house and land packages
                in {data.name}. No obligation.
              </p>
            </div>
            <form className="bg-white rounded-2xl p-8 sm:p-10 border border-gray-100 shadow-sm space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="hl-firstName"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    First Name *
                  </label>
                  <input
                    type="text"
                    id="hl-firstName"
                    name="firstName"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#07BAD1] focus:ring-2 focus:ring-[#07BAD1]/20 outline-none transition-all text-gray-900"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label
                    htmlFor="hl-lastName"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Last Name *
                  </label>
                  <input
                    type="text"
                    id="hl-lastName"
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
                    htmlFor="hl-email"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Email *
                  </label>
                  <input
                    type="email"
                    id="hl-email"
                    name="email"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#07BAD1] focus:ring-2 focus:ring-[#07BAD1]/20 outline-none transition-all text-gray-900"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="hl-phone"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Phone *
                  </label>
                  <input
                    type="tel"
                    id="hl-phone"
                    name="phone"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#07BAD1] focus:ring-2 focus:ring-[#07BAD1]/20 outline-none transition-all text-gray-900"
                    placeholder="0412 345 678"
                  />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="hl-budget"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Budget
                  </label>
                  <select
                    id="hl-budget"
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
                    htmlFor="hl-timeline"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Timeline
                  </label>
                  <select
                    id="hl-timeline"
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
                  htmlFor="hl-message"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Preferred Estate or Requirements
                </label>
                <textarea
                  id="hl-message"
                  name="message"
                  rows={3}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#07BAD1] focus:ring-2 focus:ring-[#07BAD1]/20 outline-none transition-all text-gray-900 resize-none"
                  placeholder={`Tell us what you're looking for in ${data.name}...`}
                />
              </div>
              <input type="hidden" name="suburb" value={slug} />
              <button
                type="submit"
                className="w-full py-4 bg-[#07BAD1] text-white font-semibold rounded-lg hover:bg-[#0698ab] transition-colors shadow-md hover:shadow-lg text-base"
              >
                Register for {data.name} Updates
              </button>
              <p className="text-xs text-[#9B9898] text-center">
                By submitting this form you agree to be contacted by Thomson
                Property Group regarding house and land opportunities in{" "}
                {data.name}.
              </p>
            </form>
          </div>
        </section>

        {/* -------------------------------------------------------- */}
        {/*  Other H&L suburbs                                        */}
        {/* -------------------------------------------------------- */}
        <section className="py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-10">
              Other House &amp; Land Locations
            </h2>
            <div className="grid sm:grid-cols-3 gap-6">
              {data.otherHLSuburbs.map((other) => (
                <Link
                  key={other.slug}
                  href={`/house-and-land/${other.slug}`}
                  className="group bg-gray-50 rounded-xl p-6 border border-gray-100 hover:shadow-md hover:border-[#07BAD1]/20 transition-all text-center"
                >
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-[#07BAD1] transition-colors">
                    {other.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#9B9898]">
                    House &amp; Land Packages
                  </p>
                  <p className="mt-3 text-sm font-semibold text-[#07BAD1] group-hover:translate-x-1 transition-transform inline-block">
                    View packages &rarr;
                  </p>
                </Link>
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
                href={`/suburbs/${slug}`}
                className="inline-flex items-center px-5 py-2.5 bg-gray-50 text-gray-700 font-medium rounded-lg hover:bg-[#07BAD1]/5 hover:text-[#07BAD1] border border-gray-200 transition-colors"
              >
                {data.name} Suburb Guide &rarr;
              </Link>
              <Link
                href="/house-and-land"
                className="inline-flex items-center px-5 py-2.5 bg-gray-50 text-gray-700 font-medium rounded-lg hover:bg-[#07BAD1]/5 hover:text-[#07BAD1] border border-gray-200 transition-colors"
              >
                All House &amp; Land &rarr;
              </Link>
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
                href="/blog"
                className="inline-flex items-center px-5 py-2.5 bg-gray-50 text-gray-700 font-medium rounded-lg hover:bg-[#07BAD1]/5 hover:text-[#07BAD1] border border-gray-200 transition-colors"
              >
                Blog &rarr;
              </Link>
            </div>
          </div>
        </section>

        {/* -------------------------------------------------------- */}
        {/*  CTA                                                       */}
        {/* -------------------------------------------------------- */}
        <CTASection
          title={`Build Your Dream Home in ${data.name}`}
          subtitle={`Thomson Property Group can help you find the perfect house and land package in ${data.name}. From lot selection to builder matching, we're with you every step.`}
          buttonText="Contact Us Today"
          buttonHref="/contact"
          variant="primary"
        />
      </main>
  );
}
