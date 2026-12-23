import type { Metadata } from "next";
import {
  getArticlesByCategory,
  getFeaturedArticles,
  getLatestArticles,
} from "@/lib/articles";
import { getRegionalHomepageGroups } from "@/lib/regions";
import { categoryMap } from "@/config/categories";
import { site } from "@/config/site";
import { ArticleImage } from "@/components/ArticleImage";
import { MoreLink, SectionHeading, StoryCard } from "@/components/Cards";
import { CategorySection } from "@/components/CategorySection";
import { CollectionBlock } from "@/components/CollectionBlock";
import { NewsletterDemo } from "@/components/NewsletterDemo";
import type { ArticlePreview, CategorySlug } from "@/types/article";
import Link from "next/link";

export const metadata: Metadata = {
  title: `${site.name} | ${site.tagline}`,
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    type: "website",
  },
};

export default function Home() {
  // Each story appears once on the page: every block claims what it shows.
  const used = new Set<string>();
  function take(pool: ArticlePreview[], count: number) {
    const picked = pool.filter((a) => !used.has(a.slug)).slice(0, count);
    picked.forEach((a) => used.add(a.slug));
    return picked;
  }

  const [lead, ...heroSide] = take([...getFeaturedArticles(3), ...getLatestArticles(12)], 3);
  const byCategory = (category: CategorySlug, count: number) =>
    take(getArticlesByCategory(category), count);
  const collection = (category: CategorySlug) => ({
    title: categoryMap[category].label,
    description: categoryMap[category].introduction,
    href: `/category/${category}`,
    stories: byCategory(category, 4),
  });

  // One story per region, for the first four regions in homepage order.
  const regional = getRegionalHomepageGroups(40)
    .slice(0, 4)
    .flatMap((g) => take(g.articles, 1));

  return (
    <>
      {lead && (
        <section aria-label="Top stories" className="mx-auto max-w-6xl px-4 pb-12 pt-6 md:px-8">
          <Link href={`/article/${lead.slug}`} className="group block" tabIndex={-1} aria-hidden="true">
            <ArticleImage
              src={lead.coverImage}
              alt=""
              aspectClassName="aspect-[3/2] md:aspect-[16/9]"
              preload
              sizes="(min-width: 1152px) 1088px, 100vw"
            />
          </Link>

          <div className="mt-7 grid gap-x-7 gap-y-10 lg:grid-cols-4">
            <Link href={`/article/${lead.slug}`} className="group block lg:col-span-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-red-earth">
                {categoryMap[lead.category].label}
              </span>
              <h1 className="font-serif-heading mt-2 text-3xl leading-tight text-storm-charcoal group-hover:text-prairie-blue md:text-[2.5rem] md:leading-[1.15]">
                {lead.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-muted-gray">{lead.excerpt}</p>
            </Link>
            <div className="grid grid-cols-2 content-start gap-x-5 md:gap-x-7 lg:col-span-2">
              {heroSide.map((story) => (
                <StoryCard key={story.slug} story={story} as="h2" sizes="(min-width: 1024px) 25vw, 50vw" />
              ))}
            </div>
          </div>
        </section>
      )}

      <CollectionBlock
        title="Across Oklahoma"
        description="The newest reporting from the state's metros, small towns, and tribal communities, one story from each region."
        href="/regions"
        stories={regional}
        tone="clay"
      />

      <CategorySection category="education" stories={byCategory("education", 7)} />
      <CategorySection category="healthcare" stories={byCategory("healthcare", 7)} mirrored />

      <CollectionBlock {...collection("energy-agriculture")} tone="wheat" />

      <CategorySection category="business-leaders" stories={byCategory("business-leaders", 7)} />
      <CategorySection category="finance-economy" stories={byCategory("finance-economy", 7)} mirrored />

      <CollectionBlock {...collection("community")} tone="sky" />

      <CategorySection category="beauty-wellness" stories={byCategory("beauty-wellness", 7)} />

      <section aria-label="Latest news" className="mx-auto max-w-6xl px-4 py-12 md:px-8">
        <SectionHeading title="Latest News" />
        <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 md:gap-x-7 lg:grid-cols-4">
          {take(getLatestArticles(80), 8).map((story) => (
            <StoryCard key={story.slug} story={story} sizes="(min-width: 1024px) 25vw, 50vw" />
          ))}
        </div>
        <MoreLink href="/latest" label="More latest news" />
      </section>

      <NewsletterDemo />
    </>
  );
}
