import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Jetour Kits for Jetour T2 aftermarket parts. WhatsApp, WeChat, email — we respond within 24 hours.",
  keywords: [
    "contact Jetour Kits",
    "Jetour T2 parts contact",
    "Jetour T2 wholesale inquiry",
    "WhatsApp car parts China",
    "WeChat auto parts",
    "Jetour T2 supplier contact",
    "aftermarket parts sales",
    "Jetour T2 parts support",
  ],
  openGraph: {
    type: "website",
    url: "/contact",
    title: "Contact Us",
    description:
      "Get in touch with Jetour Kits for Jetour T2 aftermarket parts. WhatsApp, WeChat, email — we respond within 24 hours.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Contact Jetour Kits — Jetour T2 Aftermarket Parts",
      },
    ],
  },
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
