export type BlogCategory =
  | "Firestick & Devices"
  | "Setup Guides"
  | "Troubleshooting"
  | "UK Buying Guides"
  | "Privacy & Legality"
  | "Reseller Business";

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  subheadings?: {
    title: string;
    body: string;
  }[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface BlogArticle {
  slug: string;
  legacySourceSlug: string;
  badge: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  category: BlogCategory;
  tags: string[];
  author: string;
  publishedAt: string; // ISO YYYY-MM-DD (rendered as DD/MM/YYYY in UK UI)
  readingTimeMinutes: number;
  featuredImage: string;
  featuredImageAlt: string;
  quickAnswerHeading: string;
  quickAnswerPoints: string[];
  sections: ArticleSection[];
  faqs: ArticleFaq[];
  internalLinks: { label: string; href: string }[];
}
