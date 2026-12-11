import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, BlogSection } from "@/lib/blog-posts";
import { site, whatsappLink } from "@/lib/site";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      url: `/blog/${post.slug}`,
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
      tags: post.keywords,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
  };
}

function renderSection(section: BlogSection, index: number) {
  switch (section.type) {
    case "h2":
      return (
        <h2 key={index} className="mt-10 font-sans text-2xl font-black text-ink sm:text-3xl">
          {section.heading}
        </h2>
      );
    case "h3":
      return (
        <h3 key={index} className="mt-6 font-sans text-xl font-bold text-ink">
          {section.heading}
        </h3>
      );
    case "p":
      return (
        <p key={index} className="mt-4 text-base leading-relaxed text-ink/70">
          {section.text}
        </p>
      );
    case "ul":
      return (
        <ul key={index} className="mt-4 space-y-2">
          {section.items?.map((item, i) => (
            <li key={i} className="flex gap-3 text-base leading-relaxed text-ink/70">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              {item}
            </li>
          ))}
        </ul>
      );
    case "tip":
      return (
        <div key={index} className="mt-6 rounded-xl border-l-4 border-accent bg-accent/5 p-5">
          <p className="text-sm font-medium leading-relaxed text-ink/80">
            <span className="font-bold text-accent">💡 Tip: </span>
            {section.text}
          </p>
        </div>
      );
    case "table":
      return (
        <div key={index} className="mt-6 overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-charcoal text-cream">
                {section.headers?.map((h, i) => (
                  <th key={i} className="border border-charcoal px-4 py-3 text-left font-bold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.rows?.map((row, i) => (
                <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-cream/50"}>
                  {row.map((cell, j) => (
                    <td key={j} className="border border-line px-4 py-3 text-ink/70">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    default:
      return null;
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const relatedPosts = blogPosts
    .filter((p) => p.slug !== post.slug && p.category === post.category)
    .slice(0, 2);

  const tocItems = post.content.filter((s) => s.type === "h2");

  return (
    <>
      {/* Breadcrumb */}
      <div className="border-b border-line bg-cream py-4">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <nav className="flex items-center gap-2 text-xs text-ink/50">
            <Link href="/" className="hover:text-accent">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-accent">Blog</Link>
            <span>/</span>
            <span className="text-ink">{post.category}</span>
          </nav>
        </div>
      </div>

      {/* Article Header */}
      <header className="bg-charcoal py-12 text-cream sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <span className="inline-block rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-[10px] font-bold uppercase tracking-wider text-accent">
            {post.category}
          </span>
          <h1 className="mt-4 font-sans text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-white/60">
            {post.description}
          </p>
          <div className="mt-6 flex items-center gap-4 text-sm text-white/40">
            <span>{post.author}</span>
            <span>•</span>
            <span>{new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</span>
            <span>•</span>
            <span>{post.readTime}</span>
          </div>
        </div>
      </header>

      {/* Table of Contents */}
      {tocItems.length >= 3 && (
        <div className="border-b border-line bg-white py-6">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <p className="mb-3 font-sans text-xs font-bold uppercase tracking-wider text-ink/40">
              Table of Contents
            </p>
            <ol className="space-y-1.5">
              {tocItems.map((item, i) => (
                <li key={i} className="text-sm">
                  <span className="text-accent">{i + 1}.</span>{" "}
                  <span className="text-ink/60">{item.heading}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}

      {/* Article Content */}
      <article className="py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="prose-content">
            {post.content.map((section, index) => renderSection(section, index))}
          </div>
        </div>
      </article>

      {/* WhatsApp CTA */}
      <section className="border-y border-line bg-cream py-12">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="font-sans text-2xl font-black text-ink">
            Questions About Jetour T2 Parts?
          </h2>
          <p className="mt-3 text-ink/60">
            Chat with us on WhatsApp for expert advice, pricing, and wholesale inquiries.
          </p>
          <a
            href={whatsappLink("Hi! I read your blog post about Jetour T2 parts and I'd like to know more.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center rounded-full bg-accent px-8 py-4 font-sans text-sm font-bold uppercase tracking-wider text-white transition-transform hover:scale-105"
          >
            Chat on WhatsApp
          </a>
        </div>
      </section>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
            <h2 className="mb-8 font-sans text-2xl font-black text-ink">
              Related Articles
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {relatedPosts.map((rp) => (
                <Link
                  key={rp.slug}
                  href={`/blog/${rp.slug}`}
                  className="group flex flex-col rounded-xl border border-line bg-white p-6 transition-all hover:border-accent hover:shadow-lg"
                >
                  <span className="text-[10px] font-bold uppercase tracking-wider text-accent">
                    {rp.category} • {rp.readTime}
                  </span>
                  <h3 className="mt-3 font-sans text-lg font-bold text-ink transition-colors group-hover:text-accent">
                    {rp.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-ink/60">{rp.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Article JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.description,
            datePublished: post.date,
            dateModified: post.date,
            author: {
              "@type": "Organization",
              name: post.author,
              url: "https://jetourkits.com",
            },
            publisher: {
              "@type": "Organization",
              name: site.name,
              logo: {
                "@type": "ImageObject",
                url: "https://jetourkits.com/logo.svg",
              },
            },
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": `https://jetourkits.com/blog/${post.slug}`,
            },
            keywords: post.keywords.join(", "),
          }),
        }}
      />
    </>
  );
}
