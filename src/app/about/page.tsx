import type { Metadata } from "next";
import Link from "next/link";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "About Thomson Property Group | Real Estate Agents Burpengary",
  description:
    "Meet the team behind Thomson Property Group. A family-run real estate agency based in Burpengary, specialising in residential sales, property management, and off-market transactions across the Moreton Bay region.",
  openGraph: {
    title: "About Thomson Property Group | Real Estate Agents Burpengary",
    description:
      "Meet the team behind Thomson Property Group. A family-run real estate agency based in Burpengary, specialising in residential sales, property management, and off-market transactions across the Moreton Bay region.",
    type: "website",
  },
  alternates: {
    canonical: "https://www.thomsonpropertygroup.com.au/about",
  },
};

const TEAM = [
  {
    name: "Matthew Thomson",
    initials: "MT",
    role: "Principal / Director",
    phone: "0424 135 879",
    email: "matthew@thomsonpropertygroup.com.au",
    bio: "Matthew is the driving force behind Thomson Property Group. With years of experience in the Moreton Bay real estate market, he brings a deep understanding of local property values, buyer behaviour, and market trends. Matthew founded the agency with a simple philosophy: treat every client the way you would want to be treated. His hands-on approach means he is personally involved in every transaction, ensuring sellers achieve the best possible result and buyers find the right home.",
    specialties: [
      "Residential Sales",
      "Off-Market Transactions",
      "House & Land Packages",
      "Market Appraisals",
    ],
    social: {
      facebook: "https://www.facebook.com/thomsonpropertygroup",
      instagram: "https://www.instagram.com/thomsonpropertygroup",
      linkedin: "https://www.linkedin.com/company/thomson-property-group",
    },
  },
  {
    name: "Dylan Thomson",
    initials: "DT",
    role: "Property Manager / Sales Associate",
    phone: "0424 135 879",
    email: "dylan@thomsonpropertygroup.com.au",
    bio: "Dylan manages the property management division of Thomson Property Group, overseeing rental portfolios across Burpengary, Caboolture, Narangba, and surrounding suburbs. He also works alongside Matthew in the sales team, bringing a fresh perspective and strong attention to detail. Dylan is known for his responsiveness, clear communication, and genuine care for both landlords and tenants. His goal is to maximise rental returns while keeping properties well-maintained and tenants happy.",
    specialties: [
      "Property Management",
      "Tenant Screening",
      "Rental Appraisals",
      "Sales Support",
    ],
    social: {
      facebook: "https://www.facebook.com/thomsonpropertygroup",
      instagram: "https://www.instagram.com/thomsonpropertygroup",
      linkedin: "https://www.linkedin.com/company/thomson-property-group",
    },
  },
];

const VALUES = [
  {
    title: "Integrity",
    description:
      "We believe in complete transparency with our clients. No inflated appraisals, no hidden fees, no empty promises. We give you honest advice based on real market data, even when it is not what you want to hear.",
    icon: (
      <svg
        className="w-7 h-7"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
        />
      </svg>
    ),
  },
  {
    title: "Local Expertise",
    description:
      "We live and work in the Moreton Bay region. We know the streets, the schools, the parks, and the people. This hyper-local knowledge allows us to price properties accurately and match buyers with the suburbs and homes that genuinely suit their needs.",
    icon: (
      <svg
        className="w-7 h-7"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
        />
      </svg>
    ),
  },
  {
    title: "Client-First",
    description:
      "Your goals are our goals. Whether you are selling your family home, buying your first property, or managing an investment portfolio, we tailor our approach to your specific situation. We measure our success by your outcome, not our commission.",
    icon: (
      <svg
        className="w-7 h-7"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
        />
      </svg>
    ),
  },
  {
    title: "Innovation",
    description:
      "We embrace modern marketing strategies, technology, and data-driven insights to give our clients an edge. From off-market sales networks to digital marketing campaigns, we use every tool available to achieve the best result.",
    icon: (
      <svg
        className="w-7 h-7"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
        />
      </svg>
    ),
  },
];

const SERVICE_SUBURBS = [
  { name: "Burpengary", slug: "burpengary" },
  { name: "Caboolture", slug: "caboolture" },
  { name: "Narangba", slug: "narangba" },
  { name: "Morayfield", slug: "morayfield" },
  { name: "Deception Bay", slug: "deception-bay" },
  { name: "North Lakes", slug: "north-lakes" },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#07BAD1]/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-[#9A65A8]/10 blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <nav className="flex items-center gap-2 text-sm text-gray-400 mb-8">
            <Link href="/" className="hover:text-[#07BAD1] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-white font-medium">About</span>
          </nav>
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              The Family Name You Can Trust
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-gray-300 leading-relaxed">
              Thomson Property Group is a family-owned and operated real estate
              agency proudly serving the Moreton Bay region. We believe in
              honest conversations, real results, and putting our clients first
              in every transaction.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-sm font-semibold text-[#07BAD1] uppercase tracking-wider mb-3">
                Our Story
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
                Built on Family Values, Driven by Results
              </h2>
              <div className="mt-6 space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Thomson Property Group was founded in Burpengary with a clear
                  vision: to create a real estate agency that genuinely puts its
                  clients first. As a family-run business, we understand that
                  buying or selling a property is one of the most important
                  decisions you will ever make, and we treat every transaction
                  with the care and attention it deserves.
                </p>
                <p>
                  Unlike large franchise agencies where you can become just
                  another number, at Thomson Property Group you deal directly
                  with the people who own the business. Our reputation is our
                  livelihood, and we protect it by delivering honest advice,
                  transparent communication, and outstanding results for every
                  client.
                </p>
                <p>
                  We specialise in the Moreton Bay corridor, covering suburbs
                  including Burpengary, Caboolture, Narangba, Morayfield,
                  Deception Bay, and North Lakes. This focused approach means
                  we know these communities inside and out, from median prices
                  and buyer demographics to school catchments and upcoming
                  infrastructure projects.
                </p>
              </div>
            </div>
            <img
              src="https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=800&h=600&fit=crop"
              alt="Thomson Property Group office in Burpengary, Queensland"
              className="rounded-2xl h-80 lg:h-96 w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-[#07BAD1] uppercase tracking-wider mb-3">
              Our Team
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Meet the Thomson Family
            </h2>
            <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
              When you work with Thomson Property Group, you work directly with
              the people who own the business. No hand-offs, no junior staff
              handling your sale behind the scenes.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {TEAM.map((member) => (
              <div
                key={member.name}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
              >
                <div className="p-8">
                  <div className="flex flex-col sm:flex-row gap-6">
                    {/* Photo Placeholder */}
                    <div className="w-28 h-28 rounded-2xl bg-[#9B9898] flex items-center justify-center text-white font-bold text-3xl shrink-0 mx-auto sm:mx-0">
                      {member.initials}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">
                        {member.name}
                      </h3>
                      <p className="text-[#07BAD1] font-medium mt-1">
                        {member.role}
                      </p>
                    </div>
                  </div>

                  <p className="mt-6 text-gray-600 leading-relaxed">
                    {member.bio}
                  </p>

                  {/* Specialties */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {member.specialties.map((specialty) => (
                      <span
                        key={specialty}
                        className="px-3 py-1 text-xs font-medium rounded-full bg-[#07BAD1]/10 text-[#07BAD1]"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>

                  {/* Contact Info */}
                  <div className="mt-6 pt-6 border-t border-gray-100 flex flex-wrap items-center gap-6">
                    <a
                      href={`tel:${member.phone.replace(/\s/g, "")}`}
                      className="flex items-center gap-2 text-sm text-gray-600 hover:text-[#07BAD1] transition-colors"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                        />
                      </svg>
                      {member.phone}
                    </a>
                    <a
                      href={`mailto:${member.email}`}
                      className="flex items-center gap-2 text-sm text-gray-600 hover:text-[#07BAD1] transition-colors"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                        />
                      </svg>
                      {member.email}
                    </a>
                    <div className="flex items-center gap-3">
                      <a
                        href={member.social.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-[#07BAD1] transition-colors"
                        aria-label={`${member.name} Facebook`}
                      >
                        <svg
                          className="w-5 h-5"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                        </svg>
                      </a>
                      <a
                        href={member.social.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-[#07BAD1] transition-colors"
                        aria-label={`${member.name} Instagram`}
                      >
                        <svg
                          className="w-5 h-5"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                        </svg>
                      </a>
                      <a
                        href={member.social.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-[#07BAD1] transition-colors"
                        aria-label={`${member.name} LinkedIn`}
                      >
                        <svg
                          className="w-5 h-5"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-[#9A65A8] uppercase tracking-wider mb-3">
              Our Values
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              What We Stand For
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {VALUES.map((value) => (
              <div
                key={value.title}
                className="text-center p-6 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-14 h-14 mx-auto rounded-xl bg-[#07BAD1]/10 text-[#07BAD1] flex items-center justify-center mb-5">
                  {value.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm text-gray-500 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-sm font-semibold text-[#07BAD1] uppercase tracking-wider mb-3">
                Service Areas
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
                Proudly Serving the Moreton Bay Region
              </h2>
              <p className="mt-4 text-gray-500 leading-relaxed">
                We focus our efforts on the suburbs we know best. This allows
                us to provide accurate market appraisals, targeted buyer
                matching, and the kind of local insight that only comes from
                living and working in the community.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-3">
                {SERVICE_SUBURBS.map((suburb) => (
                  <Link
                    key={suburb.slug}
                    href={`/suburbs/${suburb.slug}`}
                    className="flex items-center gap-2 px-4 py-3 bg-white rounded-lg border border-gray-100 hover:border-[#07BAD1] hover:shadow-sm transition-all group"
                  >
                    <svg
                      className="w-4 h-4 text-[#07BAD1]"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                      />
                    </svg>
                    <span className="text-sm font-medium text-gray-700 group-hover:text-[#07BAD1] transition-colors">
                      {suburb.name}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-gradient-to-br from-gray-200 to-gray-300 rounded-2xl h-80 lg:h-96 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-white/80 flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-[#07BAD1]"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z"
                    />
                  </svg>
                </div>
                <span className="text-sm text-gray-500">Service Area Map</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="Ready to Work With a Team That Cares?"
        subtitle="Whether you are buying, selling, or need property management, Thomson Property Group is here to help."
        buttonText="Get in Touch"
        buttonHref="/contact"
        variant="purple"
      />
    </>
  );
}
