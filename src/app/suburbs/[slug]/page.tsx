import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CTASection from "@/components/CTASection";

/* ------------------------------------------------------------------ */
/*  Suburb data                                                        */
/* ------------------------------------------------------------------ */

interface SuburbData {
  name: string;
  postcode: string;
  description: string;
  medianHouse: string;
  medianUnit: string;
  population: string;
  highlights: string[];
  schools: string[];
  keyFeatures: string;
  rentalYield: string;
  vacancyRate: string;
  averageDaysOnMarket: string;
  blogPosts: { title: string; href: string }[];
  relatedSuburbs: { name: string; slug: string }[];
  hasHouseAndLand: boolean;
  image: string;
}

const suburbs: Record<string, SuburbData> = {
  burpengary: {
    name: "Burpengary",
    postcode: "4505",
    description:
      "Burpengary is a thriving suburb in the Moreton Bay Region, perfectly positioned between Brisbane CBD and the Sunshine Coast. Known for its family-friendly atmosphere, excellent schools, and rapid infrastructure growth, Burpengary offers the ideal blend of suburban tranquility and urban convenience.",
    medianHouse: "$650,000",
    medianUnit: "$420,000",
    population: "16,500",
    highlights: [
      "Direct train line to Brisbane CBD (under 50 minutes)",
      "Major retail precinct along Burpengary Road",
      "Close proximity to Bruce Highway and future rail upgrades",
      "Family-friendly parks including Burpengary Creek and nature reserves",
      "Growing cafe and dining scene",
      "Strong community spirit with regular local events",
    ],
    schools: [
      "Burpengary State School",
      "Burpengary State Secondary College",
      "Burpengary Meadows State School",
      "Living Faith Lutheran Primary School",
    ],
    keyFeatures:
      "Burpengary continues to experience strong growth driven by infrastructure investment and population expansion in the Moreton Bay corridor. The suburb benefits from its train station providing direct commuter access to Brisbane, a growing retail and commercial precinct, and a range of housing options from modern estates to established homes on larger blocks. Families are drawn to Burpengary for its quality schools, safe streets, and proximity to outdoor recreation areas. With the Moreton Bay Rail Link and continued investment in road infrastructure, Burpengary is positioned as one of the most accessible and liveable suburbs in the northern corridor.",
    rentalYield: "4.2%",
    vacancyRate: "0.8%",
    averageDaysOnMarket: "21",
    blogPosts: [
      { title: "Why Burpengary Is Moreton Bay's Best-Kept Secret", href: "/blog/burpengary-best-kept-secret" },
      { title: "Top 5 Reasons Families Choose Burpengary", href: "/blog/families-choose-burpengary" },
    ],
    relatedSuburbs: [
      { name: "Narangba", slug: "narangba" },
      { name: "Morayfield", slug: "morayfield" },
    ],
    hasHouseAndLand: true,
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1600&h=600&fit=crop",
  },
  caboolture: {
    name: "Caboolture",
    postcode: "4510",
    description:
      "Caboolture is a major hub in the Moreton Bay Region offering affordable living with excellent amenities. With its own hospital, major shopping centres, and direct rail to Brisbane, Caboolture provides everything you need right on your doorstep.",
    medianHouse: "$580,000",
    medianUnit: "$380,000",
    population: "26,000",
    highlights: [
      "Caboolture Hospital and major medical facilities",
      "Morayfield Shopping Centre and Caboolture Hub nearby",
      "Express train to Brisbane CBD",
      "Affordable entry point for first home buyers",
      "Extensive parks and sporting facilities",
      "Growing employment precinct",
    ],
    schools: [
      "Caboolture State School",
      "Caboolture State High School",
      "Caboolture East State School",
      "St Columban's College",
      "Grace Lutheran College (nearby)",
    ],
    keyFeatures:
      "Caboolture sits at the heart of the Moreton Bay growth corridor, offering some of the most affordable housing options within commuting distance of Brisbane. The suburb is a self-contained hub with its own hospital, TAFE campus, government services, and major retail centres. Recent investment in the Caboolture town centre revitalisation has brought new dining, entertainment, and community spaces. For investors, Caboolture offers strong rental yields driven by consistent demand from healthcare workers, young professionals, and families. The suburb's proximity to the Bruce Highway and rail line ensures connectivity to both Brisbane and the Sunshine Coast.",
    rentalYield: "4.8%",
    vacancyRate: "0.6%",
    averageDaysOnMarket: "18",
    blogPosts: [
      { title: "Caboolture Real Estate: 2025 Market Update", href: "/blog/caboolture-market-update" },
      { title: "Is Caboolture Good for Investment?", href: "/blog/caboolture-investment-guide" },
    ],
    relatedSuburbs: [
      { name: "Morayfield", slug: "morayfield" },
      { name: "Burpengary", slug: "burpengary" },
    ],
    hasHouseAndLand: true,
    image: "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=1600&h=600&fit=crop",
  },
  narangba: {
    name: "Narangba",
    postcode: "4504",
    description:
      "Narangba is a premium family suburb in the Moreton Bay Region known for its leafy streets, quality homes, and outstanding school choices. Positioned just 35km north of Brisbane CBD, Narangba delivers a semi-rural lifestyle with all modern conveniences.",
    medianHouse: "$720,000",
    medianUnit: "$480,000",
    population: "18,200",
    highlights: [
      "Premium residential estates with modern homes",
      "Narangba Valley State High School (highly regarded)",
      "Narangba train station with direct city access",
      "Lush bushland reserves and walking trails",
      "Low crime rates and strong community",
      "Close to North Lakes shopping and entertainment",
    ],
    schools: [
      "Narangba Valley State School",
      "Narangba Valley State High School",
      "Jinibara State School",
      "Our Lady of the Way Catholic Primary School",
    ],
    keyFeatures:
      "Narangba is one of the most sought-after suburbs in the Moreton Bay Region, commanding higher median prices thanks to its reputation for quality homes and a family-focused lifestyle. The suburb features a mix of established homes on generous blocks and modern estates with contemporary designs. Narangba Valley State High School is one of the top-performing public schools in the region, making the suburb particularly attractive to families with school-age children. Nature lovers appreciate the abundance of bushland, creek corridors, and parks. The Narangba industrial estate also provides local employment opportunities, reducing commute dependency.",
    rentalYield: "3.8%",
    vacancyRate: "0.7%",
    averageDaysOnMarket: "19",
    blogPosts: [
      { title: "Narangba: Premium Family Living in Moreton Bay", href: "/blog/narangba-family-living" },
      { title: "School Zones That Drive Property Value in Narangba", href: "/blog/narangba-school-zones" },
    ],
    relatedSuburbs: [
      { name: "Burpengary", slug: "burpengary" },
      { name: "North Lakes", slug: "north-lakes" },
    ],
    hasHouseAndLand: true,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&h=600&fit=crop",
  },
  morayfield: {
    name: "Morayfield",
    postcode: "4506",
    description:
      "Morayfield is a rapidly growing suburb anchored by one of Queensland's largest shopping centres. Offering affordable housing, excellent amenities, and strong transport links, Morayfield is a top choice for families and investors alike.",
    medianHouse: "$600,000",
    medianUnit: "$400,000",
    population: "22,000",
    highlights: [
      "Morayfield Shopping Centre (major regional centre)",
      "New master-planned residential estates",
      "Close to Caboolture Hospital",
      "Morayfield train station with regular services",
      "Extensive parklands and sporting complexes",
      "Strong capital growth trajectory",
    ],
    schools: [
      "Morayfield State School",
      "Morayfield State High School",
      "Morayfield East State School",
      "Minimbah State School",
    ],
    keyFeatures:
      "Morayfield has undergone a significant transformation in recent years with major infrastructure investment and new residential developments reshaping the suburb. The Morayfield Shopping Centre precinct serves as a regional hub, attracting retailers, services, and employment. New master-planned communities are delivering modern, well-designed homes at price points accessible to first home buyers and young families. The suburb benefits from its train station, proximity to the Bruce Highway, and access to Caboolture's hospital and service network. Morayfield's combination of affordability, amenity, and growth potential makes it a standout for both owner-occupiers and investors.",
    rentalYield: "4.5%",
    vacancyRate: "0.7%",
    averageDaysOnMarket: "20",
    blogPosts: [
      { title: "Morayfield's Growth Story: What Buyers Need to Know", href: "/blog/morayfield-growth-story" },
      { title: "Best New Estates in Morayfield 2025", href: "/blog/morayfield-new-estates" },
    ],
    relatedSuburbs: [
      { name: "Caboolture", slug: "caboolture" },
      { name: "Burpengary", slug: "burpengary" },
    ],
    hasHouseAndLand: true,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&h=600&fit=crop",
  },
  "deception-bay": {
    name: "Deception Bay",
    postcode: "4508",
    description:
      "Deception Bay is a coastal suburb in the Moreton Bay Region offering affordable waterfront living. With stunning bay views, a revitalised foreshore, and easy access to the Bruce Highway, Deception Bay is gaining attention from buyers seeking value and lifestyle.",
    medianHouse: "$580,000",
    medianUnit: "$390,000",
    population: "20,500",
    highlights: [
      "Stunning Moreton Bay waterfront and foreshore parklands",
      "Affordable entry point with coastal lifestyle",
      "Revitalised town centre and dining precinct",
      "Close to North Lakes Westfield and amenities",
      "Boat ramps and fishing spots",
      "Strong rental demand and investor returns",
    ],
    schools: [
      "Deception Bay State School",
      "Deception Bay State High School",
      "Deception Bay North State School",
      "Grace Lutheran College",
    ],
    keyFeatures:
      "Deception Bay offers something unique in the Moreton Bay market: affordable coastal living within commuting distance of Brisbane. The suburb's foreshore precinct has been significantly upgraded with new walking paths, playgrounds, BBQ facilities, and community spaces, breathing new life into the area. Buyers can still find entry-level homes at competitive prices while enjoying bay breezes and water views. The suburb is undergoing a demographic shift with young families and professionals drawn to the lifestyle and value proposition. Proximity to North Lakes provides access to major retail, dining, and entertainment without the premium price tag.",
    rentalYield: "5.0%",
    vacancyRate: "0.9%",
    averageDaysOnMarket: "17",
    blogPosts: [
      { title: "Deception Bay: Coastal Living Without the Price Tag", href: "/blog/deception-bay-coastal-living" },
      { title: "Waterfront Lifestyle on a Budget in Deception Bay", href: "/blog/deception-bay-waterfront" },
    ],
    relatedSuburbs: [
      { name: "North Lakes", slug: "north-lakes" },
      { name: "Caboolture", slug: "caboolture" },
    ],
    hasHouseAndLand: false,
    image: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=1600&h=600&fit=crop",
  },
  "north-lakes": {
    name: "North Lakes",
    postcode: "4509",
    description:
      "North Lakes is the premier master-planned community in the Moreton Bay Region. Home to Westfield North Lakes, top-tier schools, and a thriving business district, North Lakes sets the benchmark for modern suburban living in South East Queensland.",
    medianHouse: "$780,000",
    medianUnit: "$520,000",
    population: "24,000",
    highlights: [
      "Westfield North Lakes (major regional shopping centre)",
      "Award-winning master-planned community",
      "North Lakes State College (highly rated)",
      "Extensive lakeside parks and green spaces",
      "Thriving business and commercial precinct",
      "Close to Brisbane Airport (25 minutes)",
    ],
    schools: [
      "North Lakes State College",
      "The Lakes College",
      "Bounty Boulevard State School",
      "Mango Hill State School",
      "Mueller College",
    ],
    keyFeatures:
      "North Lakes is the flagship suburb of the Moreton Bay Region, developed as a master-planned community that has set the standard for integrated urban design. The suburb features Westfield North Lakes as its retail anchor, along with a growing commercial precinct that provides local employment. Housing ranges from modern townhomes to executive family residences, all within a well-planned streetscape with abundant green space. North Lakes State College is one of the most in-demand schools in the region. The suburb's proximity to the Bruce Highway and future Mango Hill rail connection ensures excellent connectivity. North Lakes consistently records strong property values and is considered a blue-chip holding in the Moreton Bay market.",
    rentalYield: "3.6%",
    vacancyRate: "0.5%",
    averageDaysOnMarket: "16",
    blogPosts: [
      { title: "North Lakes Property Market: Where to Next?", href: "/blog/north-lakes-market-outlook" },
      { title: "Living in North Lakes: The Complete Guide", href: "/blog/north-lakes-complete-guide" },
    ],
    relatedSuburbs: [
      { name: "Deception Bay", slug: "deception-bay" },
      { name: "Narangba", slug: "narangba" },
    ],
    hasHouseAndLand: false,
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&h=600&fit=crop",
  },
};

/* ------------------------------------------------------------------ */
/*  Static params & metadata                                           */
/* ------------------------------------------------------------------ */

export function generateStaticParams() {
  return Object.keys(suburbs).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const suburb = suburbs[slug];
  if (!suburb) return { title: "Suburb Not Found | Thomson Property Group" };

  return {
    title: `Real Estate ${suburb.name} | Houses for Sale ${suburb.name} | Thomson Property Group`,
    description: `Explore ${suburb.name} ${suburb.postcode} real estate. Find houses for sale in ${suburb.name}, off-market properties, house and land packages, median prices, school zones, and local insights from Thomson Property Group.`,
    openGraph: {
      title: `Real Estate ${suburb.name} | Houses for Sale ${suburb.name}`,
      description: `Discover ${suburb.name} real estate with Thomson Property Group. Median house price ${suburb.medianHouse}, rental yield ${suburb.rentalYield}.`,
    },
    alternates: {
      canonical: `https://www.thomsonpropertygroup.com.au/suburbs/${slug}`,
    },
  };
}

/* ------------------------------------------------------------------ */
/*  Page component                                                     */
/* ------------------------------------------------------------------ */

export default async function SuburbPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const suburb = suburbs[slug];
  if (!suburb) notFound();

  return (
      <main className="min-h-screen bg-white">
        {/* -------------------------------------------------------- */}
        {/*  1. Hero                                                  */}
        {/* -------------------------------------------------------- */}
        <section className="relative overflow-hidden text-white">
          <img src={suburb.image} alt={`${suburb.name} suburb`} className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-br from-[#07BAD1]/90 via-[#0698ab]/85 to-[#9A65A8]/80" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-24 sm:py-32">
            <p className="text-sm font-semibold uppercase tracking-widest text-white/70 mb-3">
              {suburb.postcode} &middot; Moreton Bay Region
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              {suburb.name}
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-white/85 max-w-2xl leading-relaxed">
              {suburb.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/off-market"
                className="inline-flex items-center px-6 py-3 bg-white text-[#07BAD1] font-semibold rounded-lg hover:bg-gray-50 transition-colors shadow-lg"
              >
                View Off-Market Properties
              </Link>
              <Link
                href="/contact?type=appraisal"
                className="inline-flex items-center px-6 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors"
              >
                Get a Free Appraisal
              </Link>
            </div>
          </div>
        </section>

        {/* -------------------------------------------------------- */}
        {/*  2. Market Snapshot                                       */}
        {/* -------------------------------------------------------- */}
        <section className="py-16 sm:py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-4">
              {suburb.name} Market Snapshot
            </h2>
            <p className="text-center text-[#9B9898] mb-12 max-w-xl mx-auto">
              Key property statistics for {suburb.name}, QLD {suburb.postcode}
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {[
                { label: "Median House", value: suburb.medianHouse },
                { label: "Median Unit", value: suburb.medianUnit },
                { label: "Population", value: suburb.population },
                { label: "Avg Days on Market", value: suburb.averageDaysOnMarket },
                { label: "Rental Yield", value: suburb.rentalYield },
                { label: "Vacancy Rate", value: suburb.vacancyRate },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white rounded-xl p-6 text-center shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                >
                  <p className="text-2xl sm:text-3xl font-bold text-[#07BAD1]">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm text-[#9B9898] font-medium">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* -------------------------------------------------------- */}
        {/*  3. About [Suburb]                                        */}
        {/* -------------------------------------------------------- */}
        <section className="py-16 sm:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              About {suburb.name}
            </h2>
            <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed">
              <p>{suburb.keyFeatures}</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/sell"
                className="text-sm font-medium text-[#07BAD1] hover:text-[#0698ab] underline underline-offset-4 transition-colors"
              >
                Selling in {suburb.name}?
              </Link>
              <span className="text-[#9B9898]">&middot;</span>
              <Link
                href="/blog"
                className="text-sm font-medium text-[#07BAD1] hover:text-[#0698ab] underline underline-offset-4 transition-colors"
              >
                Read our blog
              </Link>
              <span className="text-[#9B9898]">&middot;</span>
              <Link
                href="/off-market"
                className="text-sm font-medium text-[#07BAD1] hover:text-[#0698ab] underline underline-offset-4 transition-colors"
              >
                Browse off-market listings
              </Link>
            </div>
          </div>
        </section>

        {/* -------------------------------------------------------- */}
        {/*  4. Why Live Here                                         */}
        {/* -------------------------------------------------------- */}
        <section className="py-16 sm:py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-12">
              Why Live in {suburb.name}?
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {suburb.highlights.map((highlight) => (
                <div
                  key={highlight}
                  className="flex items-start gap-4 bg-white rounded-xl p-6 shadow-sm border border-gray-100"
                >
                  <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-[#07BAD1]/10 text-[#07BAD1]">
                    <svg
                      className="w-5 h-5"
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
                  <p className="text-gray-700 font-medium">{highlight}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* -------------------------------------------------------- */}
        {/*  5. Schools                                               */}
        {/* -------------------------------------------------------- */}
        <section className="py-16 sm:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Schools in {suburb.name}
            </h2>
            <p className="text-[#9B9898] mb-8">
              {suburb.name} is home to highly regarded public and private schools
              serving families across the Moreton Bay Region.
            </p>
            <ul className="space-y-4">
              {suburb.schools.map((school) => (
                <li
                  key={school}
                  className="flex items-center gap-3 bg-gray-50 rounded-lg px-5 py-4"
                >
                  <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full bg-[#9A65A8]/10 text-[#9A65A8]">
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
                        d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                      />
                    </svg>
                  </span>
                  <span className="text-gray-700 font-medium">{school}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* -------------------------------------------------------- */}
        {/*  6. Off-Market Properties                                 */}
        {/* -------------------------------------------------------- */}
        <section className="py-16 sm:py-20 bg-gradient-to-br from-[#9A65A8]/5 to-[#07BAD1]/5">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <span className="inline-block px-4 py-1.5 bg-[#9A65A8]/10 text-[#9A65A8] text-sm font-semibold rounded-full mb-6">
              Exclusive Access
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Off-Market Properties in {suburb.name}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
              We currently have off-market properties available in {suburb.name}{" "}
              that are not listed on realestate.com.au or Domain. Register to
              get first access before they hit the open market.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/off-market"
                className="inline-flex items-center px-8 py-4 bg-[#9A65A8] text-white font-semibold rounded-lg hover:bg-[#7e4f8c] transition-colors shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                Register for Off-Market Access
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center px-8 py-4 border-2 border-[#9A65A8] text-[#9A65A8] font-semibold rounded-lg hover:bg-[#9A65A8]/5 transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </section>

        {/* -------------------------------------------------------- */}
        {/*  7. House & Land (conditional)                            */}
        {/* -------------------------------------------------------- */}
        {suburb.hasHouseAndLand && (
          <section className="py-16 sm:py-20">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                House &amp; Land Packages in {suburb.name}
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
                Explore brand new house and land packages in {suburb.name}.
                Perfect for first home buyers with the QLD $30,000 First Home
                Owner Grant available on new builds.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  href={`/house-and-land/${slug}`}
                  className="inline-flex items-center px-8 py-4 bg-[#07BAD1] text-white font-semibold rounded-lg hover:bg-[#0698ab] transition-colors shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                >
                  View {suburb.name} House &amp; Land
                </Link>
                <Link
                  href="/house-and-land"
                  className="inline-flex items-center px-8 py-4 border-2 border-[#07BAD1] text-[#07BAD1] font-semibold rounded-lg hover:bg-[#07BAD1]/5 transition-colors"
                >
                  All House &amp; Land Packages
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* -------------------------------------------------------- */}
        {/*  8. Recent Blog Posts                                     */}
        {/* -------------------------------------------------------- */}
        <section className="py-16 sm:py-20 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8 text-center">
              Latest {suburb.name} Insights
            </h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {suburb.blogPosts.map((post) => (
                <Link
                  key={post.href}
                  href={post.href}
                  className="group bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:border-[#07BAD1]/20 transition-all"
                >
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#07BAD1]">
                    Blog
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-gray-900 group-hover:text-[#07BAD1] transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#9B9898] font-medium group-hover:text-[#07BAD1] transition-colors">
                    Read article &rarr;
                  </p>
                </Link>
              ))}
            </div>
            <div className="text-center mt-8">
              <Link
                href="/blog"
                className="text-sm font-semibold text-[#07BAD1] hover:text-[#0698ab] underline underline-offset-4 transition-colors"
              >
                View all blog posts
              </Link>
            </div>
          </div>
        </section>

        {/* -------------------------------------------------------- */}
        {/*  9. FAQ Section                                           */}
        {/* -------------------------------------------------------- */}
        <section className="py-16 sm:py-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-10 text-center">
              {suburb.name} FAQs
            </h2>
            <div className="space-y-6">
              {[
                {
                  q: `Is ${suburb.name} a good place to live?`,
                  a: `Yes, ${suburb.name} is a highly liveable suburb in the Moreton Bay Region. Residents enjoy ${suburb.highlights[0].toLowerCase()}, ${suburb.highlights[1].toLowerCase()}, and a strong sense of community. With a population of ${suburb.population} and growing, ${suburb.name} offers an excellent quality of life with access to schools, shopping, and public transport.`,
                },
                {
                  q: `What is the median house price in ${suburb.name}?`,
                  a: `The current median house price in ${suburb.name} (${suburb.postcode}) is ${suburb.medianHouse}. The median unit price is ${suburb.medianUnit}. Properties in ${suburb.name} average ${suburb.averageDaysOnMarket} days on market, with a rental yield of ${suburb.rentalYield} and a vacancy rate of ${suburb.vacancyRate}.`,
                },
                {
                  q: `What schools are in ${suburb.name}?`,
                  a: `${suburb.name} is home to several quality schools including ${suburb.schools.join(", ")}. These schools serve families across the ${suburb.name} and broader Moreton Bay area, providing excellent education options from primary through to secondary levels.`,
                },
                {
                  q: `Are there off-market properties available in ${suburb.name}?`,
                  a: `Yes, Thomson Property Group regularly has off-market properties available in ${suburb.name} that are not advertised on public portals like realestate.com.au or Domain. Register on our off-market page to receive exclusive access to these listings before they go to market.`,
                },
              ].map((faq) => (
                <details
                  key={faq.q}
                  className="group bg-gray-50 rounded-xl border border-gray-100 overflow-hidden"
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
        {/*  Related suburbs internal links                           */}
        {/* -------------------------------------------------------- */}
        <section className="py-12 border-t border-gray-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Explore Nearby Suburbs
            </h3>
            <div className="flex flex-wrap gap-3">
              {suburb.relatedSuburbs.map((related) => (
                <Link
                  key={related.slug}
                  href={`/suburbs/${related.slug}`}
                  className="inline-flex items-center px-5 py-2.5 bg-gray-50 text-gray-700 font-medium rounded-lg hover:bg-[#07BAD1]/5 hover:text-[#07BAD1] border border-gray-200 transition-colors"
                >
                  {related.name} &rarr;
                </Link>
              ))}
              <Link
                href="/house-and-land"
                className="inline-flex items-center px-5 py-2.5 bg-gray-50 text-gray-700 font-medium rounded-lg hover:bg-[#07BAD1]/5 hover:text-[#07BAD1] border border-gray-200 transition-colors"
              >
                House &amp; Land &rarr;
              </Link>
              <Link
                href="/sell"
                className="inline-flex items-center px-5 py-2.5 bg-gray-50 text-gray-700 font-medium rounded-lg hover:bg-[#07BAD1]/5 hover:text-[#07BAD1] border border-gray-200 transition-colors"
              >
                Sell Your Property &rarr;
              </Link>
              <Link
                href="/off-market"
                className="inline-flex items-center px-5 py-2.5 bg-gray-50 text-gray-700 font-medium rounded-lg hover:bg-[#07BAD1]/5 hover:text-[#07BAD1] border border-gray-200 transition-colors"
              >
                Off-Market &rarr;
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
        {/*  10. CTA                                                  */}
        {/* -------------------------------------------------------- */}
        <CTASection
          title={`Thinking of Buying or Selling in ${suburb.name}?`}
          subtitle={`Get a free, no-obligation property appraisal from Thomson Property Group. We know ${suburb.name} inside and out.`}
          buttonText="Get Your Free Appraisal"
          buttonHref="/contact?type=appraisal"
          variant="primary"
        />
      </main>
  );
}
