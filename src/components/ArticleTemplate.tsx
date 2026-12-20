import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Calendar,
  Clock,
  User,
  List,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import type { BlogArticle } from "@/content/blog";
import { siteConfig } from "@/config/site";
import { formatUkDate, formatUkLongDate } from "@/lib/format";
import { buildFaqJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "./Breadcrumbs";
import { FaqAccordion } from "./FaqAccordion";
import { ShareButtons } from "./ShareButtons";

interface ArticleTemplateProps {
  article: BlogArticle;
  related: BlogArticle[];
  prev: BlogArticle | null;
  next: BlogArticle | null;
}

export function ArticleTemplate({
  article,
  related,
  prev,
  next,
}: ArticleTemplateProps) {
  const articleUrl = `${siteConfig.siteUrl}/blog/${article.slug}`;
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    image: `${siteConfig.siteUrl}${article.featuredImage}`,
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    inLanguage: "en-GB",
    author: {
      "@type": "Organization",
      name: article.author,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.brandName,
      url: siteConfig.siteUrl,
    },
    mainEntityOfPage: articleUrl,
  };

  const faqJsonLd =
    article.faqs.length > 0 ? buildFaqJsonLd(article.faqs) : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      <div className="py-10 sm:py-14">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Blog", path: "/blog" },
              { name: article.title, path: `/blog/${article.slug}` },
            ]}
          />

          <div className="grid gap-10 lg:grid-cols-12">
            {/* Main Elevated Article Container matching reference article design */}
            <article className="rounded-2xl border border-white/[0.08] bg-[#0b1015] p-6 sm:p-10 lg:col-span-8">
              {/* Badge */}
              <span className="inline-block rounded-full border border-[#25c96f]/40 bg-[#25c96f]/10 px-4 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#25c96f]">
                {article.badge}
              </span>

              {/* H1 */}
              <h1 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-[40px]">
                {article.title}
              </h1>

              {/* Meta Byline */}
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-white/10 pb-5 text-xs text-[#9aa3ad] sm:text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <User className="h-4 w-4 text-[#25c96f]" />
                  {article.author}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-[#25c96f]" />
                  <time dateTime={article.publishedAt}>
                    {formatUkDate(article.publishedAt)} ({formatUkLongDate(article.publishedAt)})
                  </time>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-[#25c96f]" />
                  {article.readingTimeMinutes} min read · United Kingdom
                </span>
              </div>

              {/* Intro */}
              <p className="mt-6 text-base leading-relaxed text-[#d4d8de]">
                {article.excerpt}
              </p>

              {/* Featured Image */}
              <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-xl border border-white/10">
                <Image
                  src={article.featuredImage}
                  alt={article.featuredImageAlt}
                  fill
                  priority
                  className="object-cover"
                />
              </div>

              {/* Signature Emerald Left-Bordered Quick Answer Callout (matches reference screenshot!) */}
              <div className="mt-8 rounded-xl border border-[#25c96f]/30 border-l-4 border-l-[#25c96f] bg-gradient-to-br from-[#0e2017] to-[#0a1112] p-6">
                <h2 className="text-xl font-bold text-[#25c96f]">
                  {article.quickAnswerHeading}
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#dde5e0]">
                  {article.quickAnswerPoints.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#25c96f]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Mobile / Inline Table of Contents */}
              <nav
                aria-label="Table of contents"
                className="mt-8 rounded-xl border border-white/10 bg-white/[0.02] p-5"
              >
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#25c96f]">
                  <List className="h-4 w-4" /> In This Guide
                </p>
                <ol className="mt-3 space-y-2 text-sm text-[#c6cbd2]">
                  {article.sections.map((sec, idx) => (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        className="transition-colors hover:text-[#25c96f]"
                      >
                        {idx + 1}. {sec.heading}
                      </a>
                    </li>
                  ))}
                  {article.faqs.length > 0 && (
                    <li>
                      <a
                        href="#article-faq"
                        className="transition-colors hover:text-[#25c96f]"
                      >
                        {article.sections.length + 1}. Frequently Asked Questions
                      </a>
                    </li>
                  )}
                </ol>
              </nav>

              {/* Main Body Sections */}
              <div className="mt-10 space-y-10">
                {article.sections.map((section) => (
                  <section key={section.id} id={section.id} className="scroll-mt-28 space-y-4">
                    <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
                      {section.heading}
                    </h2>

                    {section.paragraphs.map((p) => (
                      <p
                        key={p}
                        className="text-[15.5px] leading-relaxed text-[#cfd4dc]"
                      >
                        {p}
                      </p>
                    ))}

                    {section.bullets && section.bullets.length > 0 && (
                      <ul className="space-y-2.5 rounded-xl border border-white/10 bg-white/[0.02] p-5 text-sm text-[#d4d8de]">
                        {section.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#25c96f]" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {section.subheadings &&
                      section.subheadings.map((sub) => (
                        <div
                          key={sub.title}
                          className="rounded-xl border border-white/10 bg-white/[0.015] p-5"
                        >
                          <h3 className="text-lg font-semibold text-white">
                            {sub.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-[#c6cbd2]">
                            {sub.body}
                          </p>
                        </div>
                      ))}

                    {section.table && (
                      <div className="overflow-x-auto rounded-xl border border-white/10">
                        <table className="w-full min-w-[520px] text-left text-sm">
                          <thead className="bg-[#121a16] text-xs uppercase tracking-wider text-[#a4ffb1]">
                            <tr>
                              {section.table.headers.map((h) => (
                                <th key={h} className="px-4 py-3.5">
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/10 bg-[#0c1012] text-[#d1d1d1]">
                            {section.table.rows.map((row, rIdx) => (
                              <tr key={rIdx}>
                                {row.map((cell, cIdx) => (
                                  <td
                                    key={cIdx}
                                    className={`px-4 py-3.5 ${
                                      cIdx === 0 ? "font-semibold text-white" : ""
                                    }`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </section>
                ))}
              </div>

              {/* Inline UK Trial CTA */}
              <div className="emerald-glass-panel mt-10 p-6 sm:p-8">
                <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
                  Ready to Test This Setup on Your UK Device?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#c6cbd2]">
                  Put this guide into practice with a free 24-hour UK trial — evaluate
                  picture quality, UK GMT/BST EPG timing and evening broadband stability
                  before choosing a GBP plan.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    href="/free-trial"
                    className="btn-emerald rounded-[5px] px-6 py-3 text-xs font-semibold uppercase tracking-wider"
                  >
                    Start 24-Hour Free Trial
                  </Link>
                  <Link
                    href="/subscription"
                    className="btn-dark-header rounded-[5px] px-6 py-3 text-xs font-medium"
                  >
                    Compare GBP Plans
                  </Link>
                </div>
              </div>

              {/* Article FAQ */}
              {article.faqs.length > 0 && (
                <section id="article-faq" className="mt-12 scroll-mt-28">
                  <h2 className="mb-5 font-display text-3xl font-semibold text-white">
                    Frequently Asked <span className="text-[#25c96f]">Questions</span>
                  </h2>
                  <FaqAccordion items={article.faqs} />
                </section>
              )}

              {/* Tags + Social Share */}
              <div className="mt-10 flex flex-col gap-5 border-t border-white/10 pt-6">
                <div className="flex flex-wrap gap-2">
                  {article.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-[#a8adb5]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                <ShareButtons title={article.title} url={articleUrl} />
              </div>

              {/* Previous / Next Article Navigation */}
              <nav
                aria-label="Adjacent articles"
                className="mt-10 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-2"
              >
                {prev ? (
                  <Link
                    href={`/blog/${prev.slug}`}
                    className="dark-card flex flex-col gap-1 p-4 transition-colors hover:border-[#25c96f]"
                  >
                    <span className="inline-flex items-center gap-1 text-xs text-[#25c96f]">
                      <ArrowLeft className="h-3.5 w-3.5" /> Newer Guide
                    </span>
                    <span className="text-sm font-semibold text-white line-clamp-2">
                      {prev.title}
                    </span>
                  </Link>
                ) : (
                  <div />
                )}

                {next && (
                  <Link
                    href={`/blog/${next.slug}`}
                    className="dark-card flex flex-col items-end gap-1 p-4 text-right transition-colors hover:border-[#25c96f]"
                  >
                    <span className="inline-flex items-center gap-1 text-xs text-[#25c96f]">
                      Older Guide <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-sm font-semibold text-white line-clamp-2">
                      {next.title}
                    </span>
                  </Link>
                )}
              </nav>
            </article>

            {/* Right Sidebar */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="sticky top-28 space-y-6">
                {/* UK Trial Card */}
                <div className="emerald-glass-panel p-6">
                  <span className="inline-block rounded-full bg-[#25c96f]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#25c96f]">
                    United Kingdom · GBP (£)
                  </span>
                  <h2 className="mt-3 font-display text-2xl font-semibold text-white">
                    Test Before You Subscribe
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#c6cbd2]">
                    Request a 24-hour UK trial to verify Firestick, Smart TV or Apple TV
                    playback on your own broadband.
                  </p>
                  <div className="mt-5 space-y-2.5">
                    <Link
                      href="/free-trial"
                      className="btn-emerald block w-full rounded-[5px] px-5 py-3 text-center text-xs font-semibold uppercase tracking-wider"
                    >
                      Request 24h Free Trial
                    </Link>
                    <Link
                      href="/subscription"
                      className="btn-dark-header block w-full rounded-[5px] px-5 py-3 text-center text-xs font-medium"
                    >
                      View UK GBP Plans
                    </Link>
                  </div>
                </div>

                {/* Helpful Internal Links */}
                <div className="dark-card p-6">
                  <h2 className="font-display text-xl font-semibold text-white">
                    Helpful UK Resources
                  </h2>
                  <ul className="mt-4 space-y-2.5 text-sm">
                    {article.internalLinks.map((lnk) => (
                      <li key={lnk.href}>
                        <Link
                          href={lnk.href}
                          className="inline-flex items-center gap-1.5 text-[#25c96f] hover:underline"
                        >
                          <ArrowRight className="h-3.5 w-3.5" />
                          {lnk.label}
                        </Link>
                      </li>
                    ))}
                    <li>
                      <Link
                        href="/channels"
                        className="inline-flex items-center gap-1.5 text-[#c6cbd2] hover:text-[#25c96f]"
                      >
                        <ArrowRight className="h-3.5 w-3.5" />
                        UK Channels Directory
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/installation"
                        className="inline-flex items-center gap-1.5 text-[#c6cbd2] hover:text-[#25c96f]"
                      >
                        <ArrowRight className="h-3.5 w-3.5" />
                        All Device Setup Guides
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </aside>
          </div>

          {/* Related Articles */}
          <section className="mt-16 border-t border-white/10 pt-12">
            <h2 className="font-display text-3xl font-semibold text-white">
              Related UK <span className="text-[#25c96f]">Articles</span>
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {related.map((rel) => (
                <article
                  key={rel.slug}
                  className="dark-card flex flex-col justify-between p-5 transition-colors hover:border-[#25c96f]/55"
                >
                  <div>
                    <span className="inline-block rounded bg-[#25c96f]/15 px-2.5 py-0.5 text-xs font-semibold text-[#25c96f]">
                      {rel.category}
                    </span>
                    <h3 className="mt-3 text-base font-semibold leading-snug text-white hover:text-[#25c96f]">
                      <Link href={`/blog/${rel.slug}`}>{rel.title}</Link>
                    </h3>
                    <p className="mt-2 text-xs text-[#9aa3ad]">
                      {formatUkDate(rel.publishedAt)} · {rel.readingTimeMinutes} min read
                    </p>
                  </div>
                  <Link
                    href={`/blog/${rel.slug}`}
                    className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#25c96f] hover:underline"
                  >
                    Read Guide <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
