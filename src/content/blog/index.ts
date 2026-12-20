import { ARTICLES_PART_1 } from "./articles-part1";
import { ARTICLES_PART_2 } from "./articles-part2";
import { ARTICLES_PART_3 } from "./articles-part3";
import type { BlogArticle, BlogCategory } from "./types";

export type { BlogArticle, BlogCategory, ArticleSection, ArticleFaq } from "./types";

export const ALL_BLOG_ARTICLES: BlogArticle[] = [
  ...ARTICLES_PART_1,
  ...ARTICLES_PART_2,
  ...ARTICLES_PART_3,
].sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));

export const BLOG_CATEGORIES: BlogCategory[] = [
  "Firestick & Devices",
  "Setup Guides",
  "Troubleshooting",
  "UK Buying Guides",
  "Privacy & Legality",
  "Reseller Business",
];

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return ALL_BLOG_ARTICLES.find((a) => a.slug === slug);
}

export function getRelatedArticles(article: BlogArticle, limit = 3): BlogArticle[] {
  const sameCat = ALL_BLOG_ARTICLES.filter(
    (a) => a.slug !== article.slug && a.category === article.category
  );
  const others = ALL_BLOG_ARTICLES.filter(
    (a) => a.slug !== article.slug && a.category !== article.category
  );
  return [...sameCat, ...others].slice(0, limit);
}

export function getAdjacentArticles(slug: string): {
  prev: BlogArticle | null;
  next: BlogArticle | null;
} {
  const idx = ALL_BLOG_ARTICLES.findIndex((a) => a.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? ALL_BLOG_ARTICLES[idx - 1] : null,
    next: idx < ALL_BLOG_ARTICLES.length - 1 ? ALL_BLOG_ARTICLES[idx + 1] : null,
  };
}
