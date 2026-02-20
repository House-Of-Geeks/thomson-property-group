import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Recently Sold Properties | Burpengary, Caboolture, Narangba | Thomson Property Group",
  description:
    "View recently sold properties in Burpengary, Caboolture, Narangba, Morayfield, Deception Bay, and North Lakes. See our sales results and what homes are selling for in the Moreton Bay region.",
  keywords:
    "recently sold burpengary, recently sold caboolture, recently sold narangba, sold properties moreton bay",
  openGraph: {
    title:
      "Recently Sold Properties | Thomson Property Group",
    description:
      "View recently sold properties across the Moreton Bay region. See our sales results in Burpengary, Caboolture, Narangba, and surrounding suburbs.",
    type: "website",
  },
  alternates: {
    canonical: "https://www.thomsonpropertygroup.com.au/sold",
  },
};

export default function SoldLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
