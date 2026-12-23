import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, getCategoryBySlug } from "@/config/categories";
import { regions } from "@/config/regions";
import { getArticlesByCategory, getArticlesByCategoryAndRegion, paginateArticles } from "@/lib/articles";
import { parsePageParam } from "@/lib/pagination";
import { ArticleImage } from "@/components/ArticleImage";
import { SectionHeading, StoryGrid, StoryRow } from "@/components/Cards";
import { Pagination } from "@/components/Pagination";
import { site } from "@/config/site";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
}

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return {};
  return {
    title: category.label,
    description: category.introduction,
    alternates: { canonical: `/category/${category.slug}` },
    openGraph: {
      title: `${category.label} | ${site.name}`,
      description: category.introduction,
      type: "website",
    },
  };
}

const PAGE_SIZE = 12;

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) {
    notFound();
  }

  const { page: pageParam } = await searchParams;
  const page = parsePageParam(pageParam);

  const allArticles = getArticlesByCategory(category.slug);
  const [featured, ...rest] = allArticles;

  // Regional rail: one story per region for this category, where available.
  const regionalRail = regions
    .map((region) => getArticlesByCategoryAndRegion(category.slug, region.slug)[0])
    .filter((article): article is NonNullable<typeof article> => Boolean(article))
    .filter((article) => article.slug !== featured?.slug)
    .slice(0, 4);

  const archivePool = rest.filter(
    (article) => !regionalRail.some((r) => r.slug === article.slug)
  );
  const paginated = paginateArticles(archivePool, page, PAGE_SIZE);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:px-8">
      <SectionHeading as="h1" title={category.label} />
      <p className="mt-4 max-w-2xl text-base text-muted-gray">{category.introduction}</p>

      {featured && page === 1 && (
        <section aria-label="Featured story" className="mt-8">
          <ArticleImage
            src={featured.coverImage}
            alt={featured.title}
            aspectClassName="aspect-[3/2] md:aspect-[16/9]"
            preload
            sizes="(min-width: 1152px) 1088px, 100vw"
          />
          <Link href={`/article/${featured.slug}`} className="group mx-auto mt-6 block max-w-3xl text-center">
            <h2 className="font-serif-heading text-3xl leading-tight text-storm-charcoal group-hover:text-prairie-blue md:text-4xl">
              {featured.title}
            </h2>
            <p className="mt-3 text-base text-muted-gray">{featured.excerpt}</p>
          </Link>
        </section>
      )}

      {page === 1 && regionalRail.length > 0 && (
        <section aria-label="Across the regions" className="mt-10 bg-tint-clay p-6 md:p-8">
          <h2 className="font-serif-heading text-2xl text-storm-charcoal">Across the Regions</h2>
          <div className="mt-4 h-2 w-12 bg-red-earth" aria-hidden="true" />
          <ul className="mt-6 grid gap-x-8 gap-y-5 md:grid-cols-2">
            {regionalRail.map((story) => (
              <li key={story.slug}>
                <StoryRow story={story} kicker="region" />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-label={`More ${category.label} stories`} className="mt-12 border-t border-border-stone pt-10">
        <StoryGrid stories={paginated.items} />

        <Pagination
          basePath={`/category/${category.slug}`}
          currentPage={paginated.currentPage}
          totalPages={paginated.totalPages}
          hasNextPage={paginated.hasNextPage}
          hasPreviousPage={paginated.hasPreviousPage}
        />
      </section>
    </div>
  );
}
