import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Request a Wholesale Quote",
  description:
    "Request bulk pricing on Jetour T2 aftermarket parts. Wholesale and dealer inquiries welcome.",
  keywords: [
    "Jetour T2 wholesale quote",
    "bulk pricing Jetour parts",
    "Jetour T2 dealer inquiry",
    "wholesale body kit quote",
    "Jetour T2 bulk order",
    "car parts wholesale pricing",
    "Jetour T2 reseller quote",
    "aftermarket parts bulk quote",
  ],
  openGraph: {
    type: "website",
    url: "/quote",
    title: "Request a Wholesale Quote",
    description:
      "Request bulk pricing on Jetour T2 aftermarket parts. Wholesale and dealer inquiries welcome.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Request a Wholesale Quote — Jetour T2 Parts",
      },
    ],
  },
  alternates: {
    canonical: "/quote",
  },
};

export default function QuoteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
