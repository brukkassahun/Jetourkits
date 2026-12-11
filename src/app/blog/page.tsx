import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/lib/blog-posts";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog — Jetour T2 Parts Guides & Sourcing Tips",
  description:
    "Expert guides on Jetour T2 body kits, aftermarket parts, off-road upgrades, and sourcing car parts from China. Learn about materials, installation, shipping, and more.",
  keywords: [
    "Jetour T2 blog",
    "Jetour T2 guides",
    "aftermarket parts guide",
    "car parts China blog",
    "Jetour T2 modifications guide",
    "body kit installation guide",
  ],
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Jetour Kits Blog — T2 Parts Guides & Sourcing Tips",
    description:
      "Expert guides on Jetour T2 body kits, aftermarket parts, off-road upgrades, and sourcing from China.",
    url: "/blog",
    type: "website",
  },
};

const categoryColors: Record<string, string> = {
  "Body Kits": "bg-accent/10 text-accent border-accent/20",
  Sourcing: "bg-blue-500/10 text-blue-600 border-blue-500/20",
  "Off-Road": "bg-green-600/10 text-green-700 border-green-600/20",
  "Buyer Guides": "bg-purple-500/10 text-purple-600 border-purple-500/20",
  Accessories: "bg-orange-500/10 text-orange-600 border-orange-500/20",
  Shipping: "bg-teal-500/10 text-teal-700 border-teal-500/20",
};

export default function BlogPage() {
  const posts = [...blogPosts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const categories = Array.from(new Set(posts.map((p) => p.category)));

  return (
    <>
      {/* Hero */}
      <section className="bg-charcoal py-20 text-cream sm:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-sans text-[11px] font-bold uppercase tracking-[0.3em] text-accent">
              Jetour Kits Blog
            </p>
            <h1 className="mt-4 font-sans text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              Guides, Tips & Insights
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-white/60">
              Everything you need to know about Jetour T2 aftermarket parts —
              from choosing the right body kit to sourcing quality parts from
              China and shipping them globally.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="border-b border-line bg-cream py-6">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
          <div className="flex flex-wrap gap-2">
            <Link
              href="/blog"
              className="rounded-full border border-ink bg-ink px-4 py-2 text-xs font-bold uppercase tracking-wider text-cream transition-colors"
            >
              All Posts
            </Link>
            {categories.map((cat) => (
              <span
                key={cat}
                className={`rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-wider ${categoryColors[cat] || "border-line text-ink"}`}
              >
                {cat}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all hover:border-accent hover:shadow-lg"
              >
                {/* Article Card */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-3">
                    <span
                      className={`rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${categoryColors[post.category] || "border-line text-ink"}`}
                    >
                      {post.category}
                    </span>
                    <span className="text-xs text-ink/40">{post.readTime}</span>
                  </div>
                  <h2 className="mt-4 font-sans text-lg font-bold leading-snug text-ink transition-colors group-hover:text-accent">
                    {post.title}
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/60">
                    {post.description}
                  </p>
                  <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
                    <span className="text-xs font-medium text-ink/50">
                      {post.author}
                    </span>
                    <span className="text-xs text-ink/40">
                      {new Date(post.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-charcoal py-16 text-cream">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="font-sans text-3xl font-black sm:text-4xl">
            Ready to Upgrade Your T2?
          </h2>
          <p className="mt-4 text-white/60">
            Browse our full range of Jetour T2 body kits, accessories, and
            off-road upgrades — all sourced from certified factories in China.
          </p>
          <Link
            href="/products?model=T2"
            className="mt-8 inline-flex items-center rounded-full bg-accent px-8 py-4 font-sans text-sm font-bold uppercase tracking-wider text-white transition-transform hover:scale-105"
          >
            Shop Jetour T2 Kits
          </Link>
        </div>
      </section>

      {/* Blog JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Blog",
            name: `${site.name} Blog`,
            url: "https://jetourkits.com/blog",
            description:
              "Guides and tips on Jetour T2 aftermarket parts, sourcing from China, and vehicle modifications.",
            blogPost: posts.map((post) => ({
              "@type": "BlogPosting",
              headline: post.title,
              description: post.description,
              datePublished: post.date,
              author: {
                "@type": "Organization",
                name: post.author,
              },
              url: `https://jetourkits.com/blog/${post.slug}`,
              keywords: post.keywords.join(", "),
            })),
          }),
        }}
      />
    </>
  );
}
