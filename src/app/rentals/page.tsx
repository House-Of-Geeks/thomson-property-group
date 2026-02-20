import type { Metadata } from "next";
import Link from "next/link";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title:
    "Rentals & Property Management | Houses for Rent Burpengary | Thomson Property Group",
  description:
    "Find houses for rent in Burpengary, Caboolture, and the Moreton Bay region. Professional property management services for landlords. Tenant screening, inspections, maintenance, and rent collection.",
  keywords:
    "houses for rent burpengary, property management moreton bay, rental properties caboolture, property manager narangba",
  openGraph: {
    title:
      "Rentals & Property Management | Houses for Rent Burpengary | Thomson Property Group",
    description:
      "Find houses for rent in Burpengary, Caboolture, and the Moreton Bay region. Professional property management services for landlords.",
    type: "website",
  },
  alternates: {
    canonical: "https://www.thomsonpropertygroup.com.au/rentals",
  },
};

const RENTAL_SUBURBS = [
  { name: "Burpengary", slug: "burpengary", available: 3 },
  { name: "Caboolture", slug: "caboolture", available: 5 },
  { name: "Narangba", slug: "narangba", available: 2 },
  { name: "Morayfield", slug: "morayfield", available: 4 },
  { name: "Deception Bay", slug: "deception-bay", available: 3 },
  { name: "North Lakes", slug: "north-lakes", available: 1 },
];

const PM_SERVICES = [
  {
    title: "Tenant Screening",
    description:
      "Thorough background checks, employment verification, rental history review, and reference checks to ensure you get reliable, quality tenants.",
    icon: (
      <svg
        className="w-6 h-6"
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
    title: "Regular Inspections",
    description:
      "Routine property inspections with detailed photo reports so you always know the condition of your investment property.",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
  },
  {
    title: "Maintenance Coordination",
    description:
      "We manage all maintenance requests promptly, coordinating with trusted tradespeople to keep your property in top condition at competitive rates.",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M11.42 15.17l-5.25 5.25a2.121 2.121 0 01-3-3l5.25-5.25m7.59-3.59l3.75 3.75M11.42 15.17l3.75-3.75a1.5 1.5 0 012.12 0l3.75 3.75"
        />
      </svg>
    ),
  },
  {
    title: "Rent Collection",
    description:
      "Reliable rent collection with prompt follow-up on any arrears. We handle all payment processing and deposit directly to your nominated account.",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
  {
    title: "Financial Reporting",
    description:
      "Monthly and end-of-financial-year statements, making it easy to track your rental income, expenses, and overall investment performance.",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z"
        />
      </svg>
    ),
  },
  {
    title: "Lease Management",
    description:
      "From drafting compliant lease agreements to managing renewals and rent reviews, we handle all the paperwork and legal requirements under Queensland tenancy law.",
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
        />
      </svg>
    ),
  },
];

const FAQS = [
  {
    question: "How do I apply for a rental property?",
    answer:
      "You can apply for any of our rental listings by submitting an application through our online portal or by contacting our office directly. We typically require proof of identity, proof of income (payslips or employment letter), rental references from previous landlords, and a completed application form. Applications are processed within 24 to 48 hours.",
  },
  {
    question: "What does property management cost?",
    answer:
      "Our property management fees are competitive and transparent. We charge a percentage of the weekly rent collected, with no hidden fees. The exact rate depends on the property and level of service required. Contact us for a personalised quote and we will provide a full breakdown of all costs involved.",
  },
  {
    question: "How do I submit a maintenance request?",
    answer:
      "Tenants can submit maintenance requests through our online portal, by phone, or by email. We aim to respond to all non-urgent requests within 24 hours and arrange urgent repairs (such as plumbing emergencies or security issues) as quickly as possible, usually within a few hours.",
  },
  {
    question: "What are my rights as a tenant in Queensland?",
    answer:
      "Queensland tenants are protected under the Residential Tenancies and Rooming Accommodation Act 2008. Key rights include the right to quiet enjoyment of the property, protection against unfair eviction, the right to have essential repairs completed in a reasonable timeframe, and the right to have your bond held by the Residential Tenancies Authority (RTA). We recommend reviewing the RTA website for comprehensive information.",
  },
];

export default function RentalsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-[#9A65A8] via-[#9A65A8] to-[#7e4f8c] pt-32 pb-20 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
        >
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/5" />
          <div className="absolute -bottom-16 -left-16 w-72 h-72 rounded-full bg-white/5" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <nav className="flex items-center gap-2 text-sm text-white/60 mb-8">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-white font-medium">Rentals</span>
          </nav>
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Rentals & Property Management
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-white/80 leading-relaxed">
              Whether you are looking for your next rental home or need
              professional management for your investment property, Thomson
              Property Group has you covered across the Moreton Bay region.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="#for-tenants"
                className="inline-flex items-center px-6 py-3 bg-white text-[#9A65A8] font-semibold rounded-lg hover:bg-gray-50 transition-colors shadow-lg"
              >
                I&apos;m a Tenant
              </Link>
              <Link
                href="#for-landlords"
                className="inline-flex items-center px-6 py-3 bg-white/10 text-white font-semibold rounded-lg hover:bg-white/20 transition-colors border border-white/20"
              >
                I&apos;m a Landlord
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* For Tenants */}
      <section id="for-tenants" className="py-20 bg-white scroll-mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-sm font-semibold text-[#07BAD1] uppercase tracking-wider mb-3">
                For Tenants
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
                Find Your Next Home
              </h2>
              <div className="mt-6 space-y-4 text-gray-600 leading-relaxed">
                <p>
                  We have rental properties available across the Moreton Bay
                  region, from modern family homes in Burpengary to affordable
                  units in Caboolture and Morayfield. Our team works hard to
                  match tenants with properties that suit their needs and
                  budget.
                </p>
                <p>
                  When you rent through Thomson Property Group, you benefit
                  from a responsive property management team that takes
                  maintenance seriously, communicates clearly, and treats
                  tenants with respect.
                </p>
              </div>

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#07BAD1]/10 flex items-center justify-center shrink-0 mt-0.5">
                    <svg
                      className="w-3.5 h-3.5 text-[#07BAD1]"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={3}
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4.5 12.75l6 6 9-13.5"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      Easy Application Process
                    </h4>
                    <p className="text-sm text-gray-500 mt-1">
                      Apply online or in person. We process applications within
                      24-48 hours and keep you updated every step of the way.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#07BAD1]/10 flex items-center justify-center shrink-0 mt-0.5">
                    <svg
                      className="w-3.5 h-3.5 text-[#07BAD1]"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={3}
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4.5 12.75l6 6 9-13.5"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      Quick Maintenance Response
                    </h4>
                    <p className="text-sm text-gray-500 mt-1">
                      Submit maintenance requests online, by phone, or email.
                      Urgent issues are addressed within hours, non-urgent
                      within 24 hours.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#07BAD1]/10 flex items-center justify-center shrink-0 mt-0.5">
                    <svg
                      className="w-3.5 h-3.5 text-[#07BAD1]"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={3}
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4.5 12.75l6 6 9-13.5"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      Know Your Rights
                    </h4>
                    <p className="text-sm text-gray-500 mt-1">
                      We operate transparently under Queensland tenancy law and
                      are happy to answer any questions about your rights as a
                      tenant.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Available Rentals Teaser */}
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6">
                Available Rentals
              </h3>
              <div className="space-y-4">
                {RENTAL_SUBURBS.map((suburb) => (
                  <Link
                    key={suburb.slug}
                    href={`/suburbs/${suburb.slug}`}
                    className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-100 hover:border-[#07BAD1] hover:shadow-sm transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <svg
                        className="w-5 h-5 text-[#07BAD1]"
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
                      <span className="font-medium text-gray-700 group-hover:text-[#07BAD1] transition-colors">
                        {suburb.name}
                      </span>
                    </div>
                    <span className="text-sm text-gray-400">
                      {suburb.available} available
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* For Landlords */}
      <section id="for-landlords" className="py-20 bg-gray-50 scroll-mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-[#9A65A8] uppercase tracking-wider mb-3">
              For Landlords
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Professional Property Management
            </h2>
            <p className="mt-4 text-gray-500 max-w-2xl mx-auto leading-relaxed">
              Maximise your rental return and protect your investment with
              Thomson Property Group&apos;s comprehensive property management
              service. We handle everything so you do not have to.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PM_SERVICES.map((service) => (
              <div
                key={service.title}
                className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-[#9A65A8]/10 text-[#9A65A8] flex items-center justify-center mb-4">
                  {service.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm text-gray-500 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>

          {/* Why Choose Thomson */}
          <div className="mt-16 bg-white rounded-2xl p-8 sm:p-12 border border-gray-100">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold text-gray-900">
                  Why Choose Thomson Property Group?
                </h3>
                <div className="mt-6 space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    As a family-owned agency, we treat your investment property
                    as if it were our own. Our smaller, focused team means your
                    property gets genuine attention, not the assembly-line
                    approach of larger agencies where your property is one of
                    hundreds.
                  </p>
                  <p>
                    We specialise in the Moreton Bay region, which means we
                    understand local rental demand, tenant demographics, and
                    market rates intimately. This allows us to set competitive
                    rental prices that attract quality tenants while maximising
                    your return.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-6 bg-gray-50 rounded-xl">
                  <p className="text-3xl font-bold text-[#07BAD1]">&lt;1%</p>
                  <p className="text-sm text-gray-500 mt-2">Vacancy Rate</p>
                </div>
                <div className="text-center p-6 bg-gray-50 rounded-xl">
                  <p className="text-3xl font-bold text-[#07BAD1]">24hr</p>
                  <p className="text-sm text-gray-500 mt-2">
                    Response Time
                  </p>
                </div>
                <div className="text-center p-6 bg-gray-50 rounded-xl">
                  <p className="text-3xl font-bold text-[#9A65A8]">100%</p>
                  <p className="text-sm text-gray-500 mt-2">Transparent Fees</p>
                </div>
                <div className="text-center p-6 bg-gray-50 rounded-xl">
                  <p className="text-3xl font-bold text-[#9A65A8]">Local</p>
                  <p className="text-sm text-gray-500 mt-2">
                    Moreton Bay Experts
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Suburbs */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">
              Rentals by Suburb
            </h2>
            <p className="mt-4 text-gray-500">
              Browse available rental properties across our service areas.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {RENTAL_SUBURBS.map((suburb) => (
              <Link
                key={suburb.slug}
                href={`/suburbs/${suburb.slug}`}
                className="text-center p-6 bg-gray-50 rounded-xl border border-gray-100 hover:border-[#07BAD1] hover:shadow-sm transition-all group"
              >
                <p className="font-semibold text-gray-900 group-hover:text-[#07BAD1] transition-colors">
                  {suburb.name}
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  {suburb.available} rentals
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-6">
            {FAQS.map((faq, index) => (
              <div
                key={index}
                className="bg-white border border-gray-100 rounded-xl p-6"
              >
                <h3 className="text-lg font-semibold text-gray-900">
                  {faq.question}
                </h3>
                <p className="mt-3 text-gray-600 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="Need a Property Management Quote?"
        subtitle="Contact Thomson Property Group for a no-obligation property management proposal tailored to your investment."
        buttonText="Get a Quote"
        buttonHref="/contact"
        variant="purple"
      />
    </>
  );
}
