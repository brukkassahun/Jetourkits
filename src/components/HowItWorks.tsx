import Link from "next/link";
import { Search, FileText, Ship, ArrowRight } from "lucide-react";

const steps = [
  {
    num: "01",
    icon: Search,
    title: "Browse & Select",
    desc: "Explore our catalog of Jetour T2 body kits, bumpers, roof racks, and off-road accessories. Filter by style — Off-Road, Mecha, or Urban Aero.",
    cta: { label: "Browse Kits", href: "/products?model=T2" },
  },
  {
    num: "02",
    icon: FileText,
    title: "Request a Quote",
    desc: "Send us your kit list and shipping destination. We reply within 24 hours with pricing, fitment confirmation, and estimated delivery.",
    cta: { label: "Get a Quote", href: "/quote" },
  },
  {
    num: "03",
    icon: Ship,
    title: "We Ship to Your Door",
    desc: "ISO-certified manufacturing, quality inspection, and consolidated sea or air freight to 30+ countries. Track your order every step.",
    cta: { label: "How Shipping Works", href: "/legal/shipping" },
  },
];

export default function HowItWorks() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-2xl text-center">
        <p className="eyebrow">Simple Process</p>
        <h2 className="display-lg mt-5">From browse to build in 3 steps</h2>
        <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
          No middlemen. No guesswork. Browse certified kits, get a quote, and
          we handle manufacturing, quality control, and global shipping.
        </p>
      </div>

      <div className="mt-14 grid gap-5 sm:grid-cols-3">
        {steps.map((step) => (
          <div
            key={step.num}
            className="card-coda group relative flex h-full flex-col p-7 sm:p-8"
          >
            {/* Big number watermark */}
            <span className="pointer-events-none absolute right-5 top-3 font-display text-7xl font-black text-ink/[0.04] sm:text-8xl">
              {step.num}
            </span>

            <div className="relative z-10 flex flex-col h-full">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-cream">
                <step.icon className="h-5 w-5" strokeWidth={1.5} />
              </div>
              <h3 className="title mt-5">{step.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{step.desc}</p>
              <Link
                href={step.cta.href}
                className="mt-6 inline-flex items-center gap-2 font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-ink transition-colors group-hover:text-accent"
              >
                {step.cta.label}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={2} />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
