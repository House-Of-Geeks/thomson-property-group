import type { Metadata } from "next";
import BlogPageClient from "./BlogPageClient";

export const metadata: Metadata = {
  title: "Property Blog | Moreton Bay Real Estate Insights | Thomson Property Group",
  description:
    "Expert property insights for Moreton Bay. Read about buying, selling, market updates, and real estate tips for Burpengary, Caboolture, Narangba, and surrounding suburbs.",
  openGraph: {
    title: "Property Blog | Moreton Bay Real Estate Insights | Thomson Property Group",
    description:
      "Expert property insights for Moreton Bay. Read about buying, selling, market updates, and real estate tips for Burpengary, Caboolture, Narangba, and surrounding suburbs.",
    type: "website",
  },
  alternates: {
    canonical: "https://www.thomsonpropertygroup.com.au/blog",
  },
};

export default function BlogPage() {
  return <BlogPageClient />;
}
