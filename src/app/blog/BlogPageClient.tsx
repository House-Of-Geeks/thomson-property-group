"use client";

import { useState } from "react";
import Link from "next/link";

interface BlogPost {
  title: string;
  slug: string;
  category: "Buying" | "Selling" | "Market Updates";
  date: string;
  readTime: string;
  image: string;
  author: string;
  excerpt: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    title: "What Is an Off-Market Property Sale? A Buyer's Guide",
    slug: "what-is-off-market-property-sale",
    category: "Buying",
    date: "2026-02-15",
    readTime: "6 min",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&h=600&fit=crop",
    author: "Matthew Thomson",
    excerpt:
      "Off-market property sales are becoming increasingly popular across Moreton Bay. Discover how these private transactions work, why sellers choose them, and how you can access exclusive off-market listings in Burpengary, Caboolture, and surrounding suburbs.",
  },
  {
    title: "Why Sellers in Burpengary Are Choosing to Sell Off-Market",
    slug: "why-sellers-burpengary-sell-off-market",
    category: "Selling",
    date: "2026-02-10",
    readTime: "5 min",
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1200&h=600&fit=crop",
    author: "Matthew Thomson",
    excerpt:
      "More Burpengary homeowners are opting to sell their properties off-market in 2026. We explore the key reasons behind this growing trend, from privacy concerns to faster settlements and reduced marketing costs.",
  },
  {
    title: "House and Land Packages in Caboolture: What You Need to Know in 2026",
    slug: "house-land-packages-caboolture-2026",
    category: "Buying",
    date: "2026-02-05",
    readTime: "7 min",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&h=600&fit=crop",
    author: "Matthew Thomson",
    excerpt:
      "Caboolture is one of the most affordable growth corridors in South East Queensland. Learn about the latest house and land packages available, estate developments, pricing trends, and what first home buyers should consider before committing.",
  },
  {
    title: "Burpengary Property Market Update: February 2026",
    slug: "burpengary-property-market-update-february-2026",
    category: "Market Updates",
    date: "2026-02-01",
    readTime: "4 min",
    image: "https://images.unsplash.com/photo-1582407947092-36b542917513?w=1200&h=600&fit=crop",
    author: "Matthew Thomson",
    excerpt:
      "A comprehensive look at the Burpengary property market this month, including median house prices, days on market, auction clearance rates, and what these numbers mean for buyers and sellers in the area.",
  },
  {
    title: "How to Choose a Real Estate Agent in Queensland",
    slug: "how-to-choose-real-estate-agent-queensland",
    category: "Selling",
    date: "2026-01-25",
    readTime: "8 min",
    image: "https://images.unsplash.com/photo-1556741533-6e6a62bd8b49?w=1200&h=600&fit=crop",
    author: "Matthew Thomson",
    excerpt:
      "Choosing the right real estate agent can mean the difference between a smooth, profitable sale and months of stress. Here are the key qualities to look for, questions to ask, and red flags to watch out for when selecting an agent in Queensland.",
  },
];

const CATEGORIES = ["All", "Buying", "Selling", "Market Updates"] as const;

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-AU", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function CategoryTag({ category }: { category: string }) {
  const colorMap: Record<string, string> = {
    Buying: "bg-[#07BAD1]/10 text-[#07BAD1]",
    Selling: "bg-[#9A65A8]/10 text-[#9A65A8]",
    "Market Updates": "bg-amber-100 text-amber-700",
  };

  return (
    <span
      className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${
        colorMap[category] || "bg-gray-100 text-gray-600"
      }`}
    >
      {category}
    </span>
  );
}

function BlogCard({
  post,
  featured = false,
}: {
  post: BlogPost;
  featured?: boolean;
}) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={`group block bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 ${
        featured ? "md:grid md:grid-cols-2" : ""
      }`}
    >
      {/* Post image */}
      <img
        src={post.image}
        alt={post.title}
        className={`w-full object-cover ${
          featured ? "h-64 md:h-full" : "h-48"
        }`}
      />

      {/* Content */}
      <div
        className={`p-6 ${
          featured ? "md:p-8 md:flex md:flex-col md:justify-center" : ""
        }`}
      >
        <CategoryTag category={post.category} />

        <h2
          className={`mt-3 font-bold text-gray-900 group-hover:text-[#07BAD1] transition-colors ${
            featured ? "text-2xl md:text-3xl" : "text-lg"
          }`}
        >
          {post.title}
        </h2>

        <p
          className={`mt-3 text-gray-500 leading-relaxed ${
            featured ? "text-base" : "text-sm line-clamp-3"
          }`}
        >
          {post.excerpt}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-3 text-sm text-gray-400">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden="true">|</span>
            <span>{post.readTime} read</span>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#07BAD1]/10 flex items-center justify-center text-xs font-bold text-[#07BAD1]">
            MT
          </div>
          <span className="text-sm font-medium text-gray-700">
            {post.author}
          </span>
        </div>

        <div className="mt-4 inline-flex items-center text-sm font-semibold text-[#07BAD1] group-hover:gap-2 transition-all">
          Read More
          <svg
            className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
            />
          </svg>
        </div>
      </div>
    </Link>
  );
}

export default function BlogPageClient() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredPosts =
    activeCategory === "All"
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === activeCategory);

  const featuredPost = filteredPosts[0];
  const remainingPosts = filteredPosts.slice(1);

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-gray-50 to-white pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-gray-400 mb-8">
            <Link href="/" className="hover:text-[#07BAD1] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-gray-700 font-medium">Blog</span>
          </nav>

          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight">
              Property Blog
            </h1>
            <p className="mt-4 text-lg text-gray-500 leading-relaxed">
              Expert insights on buying, selling, and investing in Moreton Bay
              real estate. Stay informed with market updates, suburb guides, and
              practical advice from the Thomson Property Group team.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filters */}
      <section className="bg-white border-b border-gray-100 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-2 py-4 overflow-x-auto">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2 text-sm font-medium rounded-full whitespace-nowrap transition-all duration-200 ${
                  activeCategory === category
                    ? "bg-[#07BAD1] text-white shadow-sm"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-16 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {filteredPosts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-400 text-lg">
                No posts found in this category.
              </p>
            </div>
          ) : (
            <>
              {/* Featured Post */}
              {featuredPost && (
                <div className="mb-12">
                  <BlogCard post={featuredPost} featured />
                </div>
              )}

              {/* Remaining Posts Grid */}
              {remainingPosts.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {remainingPosts.map((post) => (
                    <BlogCard key={post.slug} post={post} />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-900">
            Stay Updated on Moreton Bay Property
          </h2>
          <p className="mt-4 text-gray-500 leading-relaxed">
            Get the latest market insights, new listings, and property tips
            delivered straight to your inbox. No spam, just valuable real estate
            information.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-[#07BAD1] focus:ring-2 focus:ring-[#07BAD1]/20"
            />
            <button className="px-6 py-3 bg-[#07BAD1] text-white text-sm font-semibold rounded-lg hover:bg-[#07BAD1]/90 transition-colors shadow-sm">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
