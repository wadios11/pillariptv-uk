import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ALL_BLOG_ARTICLES,
  getArticleBySlug,
  getRelatedArticles,
  getAdjacentArticles,
} from "@/content/blog";
import { buildMetadata } from "@/lib/seo";
import { ArticleTemplate } from "@/components/ArticleTemplate";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ALL_BLOG_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  return buildMetadata({
    title: article.metaTitle,
    description: article.metaDescription,
    path: `/blog/${article.slug}`,
    keywords: article.tags,
    type: "article",
    publishedTime: article.publishedAt,
    modifiedTime: article.publishedAt,
    image: article.featuredImage,
  });
}

export default async function BlogArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const related = getRelatedArticles(article, 3);
  const { prev, next } = getAdjacentArticles(article.slug);

  return (
    <ArticleTemplate
      article={article}
      related={related}
      prev={prev}
      next={next}
    />
  );
}
