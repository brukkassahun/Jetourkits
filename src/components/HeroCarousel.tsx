"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, ShieldCheck, Factory, Truck, Star } from "lucide-react";

const trustItems = [
  { icon: ShieldCheck, label: "OEM-Fit Guarantee" },
  { icon: Factory, label: "Factory Direct" },
  { icon: Truck, label: "Ships to 30+ Countries" },
];

export default function HeroCarousel() {
  return (
    <section className="relative min-h-[calc(100dvh-4rem)] overflow-hidden bg-charcoal pt-16">
      {/* Background image */}
      <motion.div
        initial={{ opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <Image
          src="/images/hero-t2.webp"
          alt="Jetour T2 with premium aftermarket body kit"
          fill
          priority
          className="object-cover object-center brightness-[0.55]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/80 to-charcoal/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-charcoal/30" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-[calc(100dvh-4rem)] max-w-[1440px] flex-col justify-center px-4 py-20 sm:px-6">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-3"
          >
            <span className="eyebrow-dark">
              <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2} />
              ISO 9001 & IATF 16949 Certified
            </span>
            <span className="flex items-center gap-1 font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-white/60">
              <Star className="h-3.5 w-3.5 fill-accent text-accent" strokeWidth={0} />
              Trusted by 500+ workshops worldwide
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-display text-4xl font-black uppercase leading-[0.95] tracking-[-0.02em] text-white sm:text-6xl lg:text-7xl"
          >
            Premium Aftermarket Kits
            <br />
            <span className="text-accent">for the Jetour T2</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg"
          >
            Body kits, bumpers, roof racks, side steps, and off-road armor —
            sourced directly from ISO-certified factories in China. Bolt-on
            fitment. Wholesale pricing. Global shipping.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link href="/products?model=T2" className="btn-accent group">
              Browse All Kits
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={2} />
            </Link>
            <Link href="/quote" className="btn-ghost-light">
              Request a Quote
            </Link>
          </motion.div>

          {/* Trust bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/15 pt-6"
          >
            {trustItems.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-2 font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-white/70"
              >
                <item.icon className="h-4 w-4 text-accent" strokeWidth={1.5} />
                {item.label}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
