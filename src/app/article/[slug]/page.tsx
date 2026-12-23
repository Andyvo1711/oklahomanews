import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAllArticles,
  getArticleBySlug,
  getRelatedArticles,
} from "@/lib/articles";
import { categoryMap } from "@/config/categories";
import { formatDisplayDate } from "@/lib/dates";
import { CategoryLabel, RegionLabel } from "@/components/StoryMeta";
import { ArticleImage } from "@/components/ArticleImage";
import { SectionHeading, StoryCard } from "@/components/Cards";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) {
    return {};
  }
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/article/${article.slug}` },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      images: [{ url: article.coverImage }],
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const related = getRelatedArticles(article, 4);
  const category = categoryMap[article.category];

  return (
    <article className="mx-auto max-w-6xl px-4 py-10 md:px-8">
      <div className="mx-auto max-w-[780px] text-center">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <CategoryLabel category={article.category} />
          <RegionLabel region={article.region} />
        </div>
        <h1 className="font-serif-heading mt-3 text-3xl leading-tight text-storm-charcoal md:text-5xl md:leading-[1.15]">
          {article.title}
        </h1>
        <p className="mt-4 text-lg text-muted-gray">{article.excerpt}</p>
        <p className="mt-3 text-sm text-muted-gray">{formatDisplayDate(article.date)}</p>
      </div>

      <div className="mx-auto mt-8 max-w-[1180px]">
        <ArticleImage
          src={article.coverImage}
          alt={article.title}
          aspectClassName="aspect-[16/9]"
          sizes="(min-width: 1180px) 1180px, 100vw"
          preload
        />
        <p className="mt-2 text-xs text-muted-gray">{article.imageCredit}</p>
      </div>

      <div
        className="article-body mx-auto mt-8 max-w-[780px]"
        dangerouslySetInnerHTML={{ __html: article.contentHtml }}
      />

      <div className="mx-auto mt-6 max-w-[780px]">
        <Link
          href={`/category/${category.slug}`}
          className="text-sm font-medium text-prairie-blue hover:text-deep-sky"
        >
          Back to {category.label}
        </Link>
      </div>

      {related.length > 0 && (
        <div className="mt-14 border-t border-border-stone pt-10">
          <SectionHeading title="Related Stories" />
          <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 md:gap-x-7 lg:grid-cols-4">
            {related.map((story) => (
              <StoryCard key={story.slug} story={story} sizes="(min-width: 1024px) 25vw, 50vw" />
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
