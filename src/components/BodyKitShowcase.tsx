"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Sparkles, Package } from "lucide-react";
import { useCurrency } from "./CurrencyProvider";

export interface ShowcaseKit {
  slug: string;
  name: string;
  price: number;
  thumbnail?: string;
  style: string;
  kitType: string;
  components: string[];
  description: string;
}

// Short marketing names for the display (cleaned from DB names)
const displayNames: Record<string, { name: string; tagline: string }> = {
  "jetour-t2-traveler-dark-knight-kit-or-jetour-t2-black-knight-body-kit": {
    name: "Dark Knight",
    tagline: "Full black-out transformation with mecha armor, wheels & suspension",
  },
  "jetour-t2-traveler-starry-sky-kit-or-jetour-t2-starry-sky-body-kit": {
    name: "Starry Sky",
    tagline: "Bold front-end redesign with aggressive stance",
  },
  "jetour-t2-jetour-traveler-starry-trail-kit-or-jetour-t2-xingtu-body-kit": {
    name: "Starry Trail (Xingtu)",
    tagline: "Adventure-ready armor with roof rack integration",
  },
  "jetour-t2-jetour-traveler-desert-eagle-kit-or-jetour-t2-desert-eagle-body-kit": {
    name: "Desert Eagle",
    tagline: "Rugged off-road conversion with front & rear bumpers",
  },
  "jetour-t2-traveler-mars-explorer-kit-or-jetour-t2-mars-explorer-body-kit": {
    name: "Mars Explorer",
    tagline: "Full expedition armor — built for the trail",
  },
  "jetour-t2-traveler-interstellar-armor-or-traveller-interstellar-mecha": {
    name: "Interstellar Mecha",
    tagline: "Exoskeleton wide-body — street presence redefined",
  },
  "jetour-t2-city-hunter-body-kit": {
    name: "City Hunter",
    tagline: "Urban street build with sport accents",
  },
  "jetour-t2-jetour-traveler-007-kit-or-jetour-t2-007-body-kit": {
    name: "007 Agent",
    tagline: "Sleek agent-style conversion kit",
  },
};

export default function BodyKitShowcase({ kits }: { kits: ShowcaseKit[] }) {
  const { format } = useCurrency();

  return (
    <section className="bg-charcoal">
      <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 sm:py-28">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow-dark">
            <Sparkles className="h-3.5 w-3.5" strokeWidth={2} />
            Full Body Kit Conversions
          </p>
          <h2 className="display-lg mx-auto mt-5 max-w-3xl text-white">
            Transform a stock T2 into <span className="text-accent">this</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
            Complete body kit packages that change everything — bumpers, armor,
            spoilers, wheels, suspension, roof racks. One kit. Total transformation.
          </p>
        </div>

        {/* Kits grid */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {kits.map((kit, idx) => {
            const display = displayNames[kit.slug] ?? {
              name: kit.name.split("(")[0].trim().replace(/Jetour T2/i, "").trim() || kit.name,
              tagline: kit.style === "Mecha" ? "Mecha-style wide body conversion" : "Full body conversion kit",
            };
            const isFeatured = idx < 3;

            return (
              <motion.div
                key={kit.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className={`group relative overflow-hidden rounded-3xl border transition-all duration-300 hover:-translate-y-1 ${
                  isFeatured
                    ? "border-accent/30 bg-gradient-to-b from-accent/10 to-transparent"
                    : "border-white/10 bg-white/5"
                }`}
              >
                <Link href={`/products/${kit.slug}`} className="flex h-full flex-col">
                  {/* Image */}
                  <div className="relative aspect-[4/3] overflow-hidden rounded-t-3xl bg-white/5">
                    {kit.thumbnail ? (
                      <Image
                        src={kit.thumbnail}
                        alt={display.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <Package className="h-12 w-12 text-white/20" strokeWidth={1} />
                      </div>
                    )}
                    {/* Style badge */}
                    <span className="absolute left-3 top-3 rounded-full bg-black/70 px-3 py-1 font-sans text-[10px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur">
                      {kit.style}
                    </span>
                    {isFeatured && (
                      <span className="absolute right-3 top-3 rounded-full bg-accent px-3 py-1 font-sans text-[10px] font-bold uppercase tracking-[0.18em] text-white">
                        Popular
                      </span>
                    )}
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="font-display text-xl font-black uppercase tracking-tight text-white sm:text-2xl">
                      {display.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/65">
                      {display.tagline}
                    </p>

                    {/* Components count */}
                    {kit.components.length > 0 && (
                      <div className="mt-4 flex items-center gap-2 font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-white/40">
                        <Package className="h-3.5 w-3.5" strokeWidth={1.5} />
                        {kit.components.length} components included
                      </div>
                    )}

                    {/* Price + CTA */}
                    <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-5">
                      <div>
                        <p className="font-sans text-[10px] font-bold uppercase tracking-[0.18em] text-white/40">
                          Complete kit from
                        </p>
                        <p className="font-display text-2xl font-black text-accent">
                          {format(kit.price)}
                        </p>
                      </div>
                      <span className="flex items-center gap-1.5 font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-white transition-colors group-hover:text-accent">
                        View
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={2} />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/products?model=T2"
            className="btn-accent group"
          >
            Browse All Kits
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={2} />
          </Link>
        </div>
      </div>
    </section>
  );
}
