"use client";

import { useState } from "react";
import Link from "next/link";

interface SoldProperty {
  id: number;
  address: string;
  suburb: string;
  suburbSlug: string;
  beds: number;
  baths: number;
  cars: number;
  landSize: string;
  soldPrice: string;
  daysOnMarket: number;
  dateSold: string;
  image: string;
}

const SOLD_PROPERTIES: SoldProperty[] = [
  {
    id: 1,
    address: "14 Banksia Drive",
    suburb: "Burpengary",
    suburbSlug: "burpengary",
    beds: 4,
    baths: 2,
    cars: 2,
    landSize: "650m\u00B2",
    soldPrice: "$735,000",
    daysOnMarket: 18,
    dateSold: "2026-02-12",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&h=400&fit=crop",
  },
  {
    id: 2,
    address: "7 Wattle Street",
    suburb: "Caboolture",
    suburbSlug: "caboolture",
    beds: 3,
    baths: 2,
    cars: 1,
    landSize: "510m\u00B2",
    soldPrice: "$545,000",
    daysOnMarket: 24,
    dateSold: "2026-02-08",
    image: "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?w=600&h=400&fit=crop",
  },
  {
    id: 3,
    address: "22 Eucalyptus Crescent",
    suburb: "Narangba",
    suburbSlug: "narangba",
    beds: 4,
    baths: 2,
    cars: 2,
    landSize: "720m\u00B2",
    soldPrice: "$780,000",
    daysOnMarket: 14,
    dateSold: "2026-02-05",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop",
  },
  {
    id: 4,
    address: "3/18 Morayfield Road",
    suburb: "Morayfield",
    suburbSlug: "morayfield",
    beds: 3,
    baths: 1,
    cars: 1,
    landSize: "350m\u00B2",
    soldPrice: "$465,000",
    daysOnMarket: 31,
    dateSold: "2026-01-30",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=400&fit=crop",
  },
  {
    id: 5,
    address: "9 Coral Court",
    suburb: "Deception Bay",
    suburbSlug: "deception-bay",
    beds: 3,
    baths: 2,
    cars: 2,
    landSize: "600m\u00B2",
    soldPrice: "$620,000",
    daysOnMarket: 20,
    dateSold: "2026-01-28",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=600&h=400&fit=crop",
  },
  {
    id: 6,
    address: "31 Lakewood Boulevard",
    suburb: "North Lakes",
    suburbSlug: "north-lakes",
    beds: 4,
    baths: 2,
    cars: 2,
    landSize: "450m\u00B2",
    soldPrice: "$855,000",
    daysOnMarket: 11,
    dateSold: "2026-01-25",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop",
  },
  {
    id: 7,
    address: "56 Station Road",
    suburb: "Burpengary",
    suburbSlug: "burpengary",
    beds: 5,
    baths: 3,
    cars: 2,
    landSize: "810m\u00B2",
    soldPrice: "$920,000",
    daysOnMarket: 9,
    dateSold: "2026-01-20",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=600&h=400&fit=crop",
  },
  {
    id: 8,
    address: "12 Grevillea Place",
    suburb: "Caboolture",
    suburbSlug: "caboolture",
    beds: 4,
    baths: 2,
    cars: 2,
    landSize: "680m\u00B2",
    soldPrice: "$595,000",
    daysOnMarket: 27,
    dateSold: "2026-01-15",
    image: "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=600&h=400&fit=crop",
  },
];

const SUBURB_FILTERS = [
  { name: "All", slug: "all" },
  { name: "Burpengary", slug: "burpengary" },
  { name: "Caboolture", slug: "caboolture" },
  { name: "Narangba", slug: "narangba" },
  { name: "Morayfield", slug: "morayfield" },
  { name: "Deception Bay", slug: "deception-bay" },
  { name: "North Lakes", slug: "north-lakes" },
];

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-AU", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function SoldPage() {
  const [activeSuburb, setActiveSuburb] = useState("all");

  const filteredProperties =
    activeSuburb === "all"
      ? SOLD_PROPERTIES
      : SOLD_PROPERTIES.filter((p) => p.suburbSlug === activeSuburb);

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-gray-50 to-white pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <nav className="flex items-center gap-2 text-sm text-gray-400 mb-8">
            <Link href="/" className="hover:text-[#07BAD1] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-gray-700 font-medium">Recently Sold</span>
          </nav>
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight">
              Recently Sold Properties
            </h1>
            <p className="mt-4 text-lg text-gray-500 leading-relaxed">
              View our recent sales results across the Moreton Bay region.
              These sold prices demonstrate our ability to achieve strong
              results for our clients in Burpengary, Caboolture, Narangba, and
              surrounding suburbs.
            </p>
          </div>
        </div>
      </section>

      {/* Suburb Filters */}
      <section className="bg-white border-b border-gray-100 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-2 py-4 overflow-x-auto">
            {SUBURB_FILTERS.map((suburb) => (
              <button
                key={suburb.slug}
                onClick={() => setActiveSuburb(suburb.slug)}
                className={`px-5 py-2 text-sm font-medium rounded-full whitespace-nowrap transition-all duration-200 ${
                  activeSuburb === suburb.slug
                    ? "bg-[#07BAD1] text-white shadow-sm"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {suburb.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Sold Properties Grid */}
      <section className="py-16 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {filteredProperties.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-400 text-lg">
                No recently sold properties in this suburb.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProperties.map((property) => (
                <div
                  key={property.id}
                  className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300"
                >
                  {/* Property Image */}
                  <div className="relative h-44">
                    <img
                      src={property.image}
                      alt={`${property.address}, ${property.suburb}`}
                      className="w-full h-44 object-cover"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="inline-block px-3 py-1 text-xs font-bold rounded-full bg-red-500 text-white">
                        SOLD
                      </span>
                    </div>
                    <div className="absolute top-3 right-3">
                      <span className="inline-block px-2 py-1 text-xs font-semibold rounded-md bg-black/60 text-white">
                        {property.soldPrice}
                      </span>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="p-5">
                    <p className="text-sm font-medium text-gray-900">
                      {property.address}
                    </p>
                    <Link
                      href={`/suburbs/${property.suburbSlug}`}
                      className="text-sm text-[#07BAD1] hover:underline font-medium"
                    >
                      {property.suburb}
                    </Link>

                    {/* Features */}
                    <div className="mt-4 flex items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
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
                            d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
                          />
                        </svg>
                        <span>{property.beds}</span>
                      </div>
                      <div className="flex items-center gap-1">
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
                            d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                        <span>{property.baths}</span>
                      </div>
                      <div className="flex items-center gap-1">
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
                            d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12"
                          />
                        </svg>
                        <span>{property.cars}</span>
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-3 gap-2 text-center">
                      <div>
                        <p className="text-xs text-gray-400">Land</p>
                        <p className="text-sm font-semibold text-gray-700">
                          {property.landSize}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400">Days</p>
                        <p className="text-sm font-semibold text-gray-700">
                          {property.daysOnMarket}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400">Sold</p>
                        <p className="text-sm font-semibold text-gray-700">
                          {formatDate(property.dateSold)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#07BAD1] via-[#07BAD1] to-[#0698ab]">
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
        >
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-10 bg-white" />
          <div className="absolute -bottom-16 -left-16 w-72 h-72 rounded-full opacity-[0.07] bg-white" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 py-20 sm:py-24 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
            Want Results Like These?
          </h2>
          <p className="mt-5 text-lg sm:text-xl text-white/85 max-w-2xl mx-auto leading-relaxed">
            If you are thinking about selling your property in the Moreton Bay
            region, talk to Thomson Property Group about how we can achieve a
            great result for you.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/sell"
              className="inline-flex items-center px-8 py-4 text-base font-semibold rounded-lg bg-white text-[#07BAD1] hover:bg-gray-50 transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Get a Free Appraisal
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center px-8 py-4 text-base font-semibold rounded-lg bg-white/10 text-white border border-white/20 hover:bg-white/20 transition-all duration-200"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
