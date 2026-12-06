import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about Jetour T2 aftermarket parts, shipping, fitment, warranty, and ordering.",
  keywords: [
    "Jetour T2 FAQ",
    "Jetour T2 parts questions",
    "Jetour T2 shipping FAQ",
    "Jetour T2 fitment guide",
    "wholesale car parts FAQ",
    "Jetour T2 warranty",
    "Jetour T2 MOQ",
    "aftermarket parts ordering",
    "Jetour Kits help",
  ],
  openGraph: {
    type: "website",
    url: "/faq",
    title: "Frequently Asked Questions",
    description:
      "Answers to common questions about Jetour T2 aftermarket parts, shipping, fitment, warranty, and ordering.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "FAQ — Jetour T2 Aftermarket Parts",
      },
    ],
  },
  alternates: {
    canonical: "/faq",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the minimum order quantity (MOQ)?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "MOQ varies by product. Body kits typically require 3–10 units, wheels require sets of 4, and tires require 20 units. Each product page displays its specific MOQ. Some accessories have no minimum order.",
      },
    },
    {
      "@type": "Question",
      name: "How do I place a wholesale order?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Browse our catalog, add products to your cart with your desired quantities, and proceed to checkout. You will need to provide your shipping details. We will calculate shipping costs based on your destination and total weight. For large volume orders, you can also use our Request a Quote feature for custom pricing.",
      },
    },
    {
      "@type": "Question",
      name: "Do you offer samples?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, sample orders are available for serious buyers considering large-volume purchases. Sample pricing is at retail price plus shipping. The difference can be credited toward your first bulk order.",
      },
    },
    {
      "@type": "Question",
      name: "Are the prices on the website wholesale prices?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, all prices displayed are wholesale prices. We also show the recommended retail price (MSRP) with strikethrough so you can see your margin. The savings percentage is calculated from MSRP to wholesale price.",
      },
    },
    {
      "@type": "Question",
      name: "What payment methods do you accept?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We accept bank transfers (TT/Telegraphic Transfer), Letters of Credit (L/C) for orders over $10,000, and approved credit terms for established customers with a trading history. All major currencies are accepted.",
      },
    },
    {
      "@type": "Question",
      name: "Do you offer volume discounts?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes! Our pricing is tiered based on quantity. Higher volumes receive better rates. For orders over $25,000, contact our sales team for a custom quote with additional discounts.",
      },
    },
    {
      "@type": "Question",
      name: "Do you offer free shipping?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No, we do not offer free shipping. Shipping costs are calculated based on your destination country and the total weight of your order. Rates are clearly displayed at checkout before you confirm your order.",
      },
    },
    {
      "@type": "Question",
      name: "How long does delivery take?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Delivery times vary by destination and shipping method. UAE: 3–5 days, GCC: 5–7 days, Middle East: 7–10 days, Europe: 10–14 days, Africa: 12–18 days, Asia: 7–12 days, North America: 12–18 days. Express air freight is available for urgent orders.",
      },
    },
    {
      "@type": "Question",
      name: "Which shipping carriers do you use?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We work with DHL, FedEx, Aramex for express shipments, and established freight forwarders for sea and air cargo. Carrier selection is optimized based on your destination, order size, and delivery urgency.",
      },
    },
    {
      "@type": "Question",
      name: "Are your parts compatible with all Jetour T2 models?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Our parts are designed to fit Jetour T2 models from 2023–2025. Each product page includes specific fitment information. We recommend verifying compatibility before ordering. Contact us if you are unsure about fitment for your specific model year.",
      },
    },
    {
      "@type": "Question",
      name: "Where are your products manufactured?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Our products are manufactured at certified facilities in China, with whom we have direct factory partnerships. All products undergo quality inspection at the factory before shipping to our Dubai warehouse for final verification.",
      },
    },
    {
      "@type": "Question",
      name: "Do you accept returns or refunds?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. All sales are final. We operate on a strict no-returns, no-refunds policy. This is standard for wholesale businesses working directly with factories. Please review your order carefully before completing payment. We encourage ordering samples before placing large bulk orders.",
      },
    },
    {
      "@type": "Question",
      name: "What if my order arrives damaged?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "If your order arrives visibly damaged due to shipping, you must report it with photos within 48 hours of delivery. We will file a claim with the carrier on your behalf. This is a shipping damage claim, not a return or refund. Please do not discard the original packaging until the claim is resolved.",
      },
    },
    {
      "@type": "Question",
      name: "What warranty do you offer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Body kits and metal accessories carry a warranty against manufacturing defects. Wheels carry a structural warranty. Tires are covered by manufacturer treadwear warranty. Warranty claims are reviewed on a case-by-case basis and may result in a credit toward a future order, not a refund or return.",
      },
    },
    {
      "@type": "Question",
      name: "Can I cancel my order?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Orders may only be cancelled within 24 hours of placement and only if the order status has not yet moved to \"Processing.\" Once an order is being processed or has shipped, cancellation is not possible. A 10% administrative fee applies to all cancelled orders.",
      },
    },
  ],
};

export default function FAQLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </head>
      {children}
    </>
  );
}
