import type { Metadata } from 'next';
import Link from 'next/link';
import SuburbCard from '@/components/SuburbCard';
import TestimonialSlider from '@/components/TestimonialSlider';
import CTASection from '@/components/CTASection';

export const metadata: Metadata = {
  title:
    'Thomson Property Group | Real Estate Agents Burpengary, Moreton Bay',
  description:
    'Thomson Property Group is the leading real estate agent in Burpengary and the Moreton Bay region. Access exclusive off-market properties in Moreton Bay before they hit the public market. Trusted family agency with 200+ properties sold.',
  keywords: [
    'real estate agent burpengary',
    'off-market properties moreton bay',
    'burpengary real estate',
    'moreton bay property',
    'thomson property group',
    'off-market sales burpengary',
    'property management moreton bay',
    'house and land moreton bay',
    'real estate narangba',
    'real estate caboolture',
    'real estate morayfield',
    'real estate deception bay',
    'real estate north lakes',
  ],
  openGraph: {
    title:
      'Thomson Property Group | Real Estate Agents Burpengary, Moreton Bay',
    description:
      'Access exclusive off-market properties in Moreton Bay before they hit the public market. The trusted family name in Burpengary real estate.',
  },
  alternates: {
    canonical: 'https://www.thomsonpropertygroup.com.au',
  },
};

const suburbs = [
  {
    name: 'Burpengary',
    slug: 'burpengary',
    description:
      'Our home base. Discover family-friendly living with excellent schools, parks and easy access to both Brisbane and the Sunshine Coast.',
    image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&h=400&fit=crop',
  },
  {
    name: 'Caboolture',
    slug: 'caboolture',
    description:
      'A thriving hub offering affordable homes, growing infrastructure and a vibrant community atmosphere in the Moreton Bay region.',
    image: 'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=600&h=400&fit=crop',
  },
  {
    name: 'Narangba',
    slug: 'narangba',
    description:
      'Peaceful semi-rural lifestyle with acreage options and modern estates, perfect for families seeking space and serenity.',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop',
  },
  {
    name: 'Morayfield',
    slug: 'morayfield',
    description:
      'One of the fastest-growing suburbs in Moreton Bay with major shopping, transport links and new housing developments.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=400&fit=crop',
  },
  {
    name: 'Deception Bay',
    slug: 'deception-bay',
    description:
      'Waterfront living at its best. Enjoy bay breezes, coastal walks and a relaxed lifestyle just minutes from major amenities.',
    image: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=600&h=400&fit=crop',
  },
  {
    name: 'North Lakes',
    slug: 'north-lakes',
    description:
      'A master-planned community with premium shopping, dining, schools and recreation — one of Queensland\'s most sought-after suburbs.',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop',
  },
];

const services = [
  {
    title: 'Residential Sales',
    description:
      'Expert guidance through every step of selling your home. We combine local knowledge with proven marketing strategies to achieve premium results.',
    href: '/sell',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955a1.126 1.126 0 011.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
      </svg>
    ),
  },
  {
    title: 'Off-Market Sales',
    description:
      'Access our exclusive network of buyers and sellers. We sell more homes off-market than most agents sell publicly — giving you the edge.',
    href: '/off-market',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
      </svg>
    ),
  },
  {
    title: 'House & Land',
    description:
      'Build your dream home with our curated house and land packages across the Moreton Bay region. New estates and turnkey solutions available.',
    href: '/house-and-land',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-1.5.545m0 6.205l3 1m1.5.5l-1.5-.5M6.75 7.364V3h-3v18m3-13.636l10.5-3.819" />
      </svg>
    ),
  },
  {
    title: 'Property Management',
    description:
      'Hassle-free property management with transparent communication, rigorous tenant screening and maximised rental returns for investors.',
    href: '/property-management',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z" />
      </svg>
    ),
  },
  {
    title: 'Commercial',
    description:
      'Specialised commercial property services including sales, leasing and investment advice across the Moreton Bay corridor.',
    href: '/commercial',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
      </svg>
    ),
  },
];

const stats = [
  { value: '200+', label: 'Properties Sold' },
  { value: '80+', label: 'Five-Star Reviews' },
  { value: '15+', label: 'Years Experience' },
  { value: '6', label: 'Suburbs Covered' },
];

const blogPosts = [
  {
    title: 'Why Off-Market Sales Are Dominating Moreton Bay in 2026',
    excerpt:
      'Discover why more homeowners in Burpengary and surrounding suburbs are choosing to sell off-market — and how it could net you a higher sale price.',
    date: '2026-02-10',
    readTime: '5 min read',
    slug: 'off-market-sales-dominating-moreton-bay-2026',
  },
  {
    title: 'Burpengary Property Market Update: What Sellers Need to Know',
    excerpt:
      'The latest data on median prices, days on market and buyer demand across Burpengary. Our local insights to help you time your sale perfectly.',
    date: '2026-01-28',
    readTime: '4 min read',
    slug: 'burpengary-property-market-update',
  },
  {
    title: '5 Home Staging Tips That Add Thousands to Your Sale Price',
    excerpt:
      'Simple, cost-effective staging strategies our team recommends to every seller. These tips consistently help achieve above-asking results.',
    date: '2026-01-15',
    readTime: '3 min read',
    slug: '5-home-staging-tips-add-thousands',
  },
];

export default function HomePage() {
  return (
    <>
      {/* ========== HERO SECTION ========== */}
      <section className="relative h-screen w-full overflow-hidden">
        {/* YouTube Video Background */}
        <div className="absolute inset-0 w-full h-full">
          <iframe
            src="https://www.youtube.com/embed/qrHpbVGIsu0?autoplay=1&mute=1&loop=1&playlist=qrHpbVGIsu0&controls=0&showinfo=0&modestbranding=1&playsinline=1&rel=0&enablejsapi=1"
            title="Thomson Property Group hero video"
            allow="autoplay; encrypted-media"
            allowFullScreen
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[177.78vh] min-w-full min-h-full"
            style={{ border: 'none' }}
          />
        </div>

        {/* Gradient Overlay */}
        <div className="hero-overlay absolute inset-0 z-10" />

        {/* Hero Content */}
        <div className="relative z-20 flex flex-col items-center justify-center h-full px-6 text-center text-white max-w-5xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight mb-6">
            Access Moreton Bay Properties{' '}
            <span className="text-[#07BAD1]">Before They Hit the Market</span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-white/90 max-w-3xl mb-10 leading-relaxed">
            We sell more homes off-market than most agents sell publicly. The
            family name you can trust since establishing in Burpengary.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/off-market"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold bg-white text-gray-900 rounded-lg hover:bg-gray-100 transition-colors duration-200"
            >
              View Off-Market Properties
            </Link>
            <Link
              href="/sell"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold border-2 border-white text-white rounded-lg hover:bg-white/10 transition-colors duration-200"
            >
              Get Free Appraisal
            </Link>
          </div>
        </div>
      </section>

      {/* ========== STATS BAR ========== */}
      <section className="bg-white shadow-md relative z-30 -mt-1">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl sm:text-4xl font-bold text-[#07BAD1]">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm sm:text-base text-[#9B9898] font-medium">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== OFF-MARKET TEASER ========== */}
      <section className="py-20 sm:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <span className="inline-block text-sm font-semibold tracking-wider uppercase text-[#9A65A8] mb-4">
                Our Difference
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Why Thomson Property Group?
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                In a market where everyone lists on the same portals, our
                off-market access is the key differentiator. We have cultivated
                an exclusive network of qualified buyers actively seeking
                properties in the Moreton Bay region — many of whom never browse
                public listings.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                This means sellers get exposure to serious, pre-qualified buyers
                before their property goes public, often resulting in faster
                sales and stronger prices. For buyers, it means first access to
                homes you simply cannot find anywhere else.
              </p>
              <Link
                href="/off-market"
                className="inline-flex items-center gap-2 text-[#07BAD1] font-semibold text-lg hover:underline group"
              >
                Discover our off-market advantage
                <svg
                  className="w-5 h-5 transition-transform group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                  />
                </svg>
              </Link>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-[#07BAD1]/20 to-[#9A65A8]/20 flex items-center justify-center">
                <div className="text-center p-8">
                  <p className="text-6xl sm:text-7xl font-bold text-[#07BAD1]">
                    60%
                  </p>
                  <p className="mt-3 text-xl text-gray-700 font-medium">
                    of our sales are off-market
                  </p>
                  <p className="mt-2 text-gray-500">
                    compared to the industry average of &lt;5%
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== SERVICES GRID ========== */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block text-sm font-semibold tracking-wider uppercase text-[#9A65A8] mb-4">
              What We Do
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
              Our Services
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <Link
                key={service.title}
                href={service.href}
                className="group block p-8 rounded-2xl border border-gray-200 hover:border-[#07BAD1]/40 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-[#07BAD1]/10 text-[#07BAD1] flex items-center justify-center mb-6 group-hover:bg-[#07BAD1] group-hover:text-white transition-colors duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  {service.description}
                </p>
                <span className="inline-flex items-center gap-1 text-[#07BAD1] font-semibold text-sm group-hover:gap-2 transition-all">
                  Learn more
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8.25 4.5l7.5 7.5-7.5 7.5"
                    />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ========== SUBURB QUICK LINKS ========== */}
      <section className="py-20 sm:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block text-sm font-semibold tracking-wider uppercase text-[#9A65A8] mb-4">
              Local Experts
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
              Explore Our Suburbs
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {suburbs.map((suburb) => (
              <SuburbCard
                key={suburb.slug}
                name={suburb.name}
                slug={suburb.slug}
                description={suburb.description}
                image={suburb.image}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ========== TESTIMONIALS ========== */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block text-sm font-semibold tracking-wider uppercase text-[#9A65A8] mb-4">
              Client Stories
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
              What Our Clients Say
            </h2>
          </div>
          <TestimonialSlider />
        </div>
      </section>

      {/* ========== CTA SECTION ========== */}
      <CTASection
        title="Ready to Make Your Move?"
        subtitle="Whether you're buying, selling or investing, our team is here to help you achieve the best possible outcome. Get a free, no-obligation property appraisal today."
        buttonText="Get Free Appraisal"
        buttonHref="/sell"
      />

      {/* ========== BLOG PREVIEW ========== */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-16 gap-4">
            <div>
              <span className="inline-block text-sm font-semibold tracking-wider uppercase text-[#9A65A8] mb-4">
                From the Blog
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
                Latest Insights
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-[#07BAD1] font-semibold hover:underline"
            >
              View all articles
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8.25 4.5l7.5 7.5-7.5 7.5"
                />
              </svg>
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group block rounded-2xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300"
              >
                <div className="aspect-[16/9] bg-gradient-to-br from-[#07BAD1]/10 to-[#9A65A8]/10" />
                <div className="p-6">
                  <div className="flex items-center gap-3 text-sm text-[#9B9898] mb-3">
                    <time dateTime={post.date}>
                      {new Date(post.date).toLocaleDateString('en-AU', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </time>
                    <span className="w-1 h-1 rounded-full bg-[#9B9898]" />
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-[#07BAD1] transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
