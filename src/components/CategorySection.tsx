import { MoreLink, SectionHeading, StoryCard, StoryRow } from "@/components/Cards";
import { categoryMap } from "@/config/categories";
import type { ArticlePreview, CategorySlug } from "@/types/article";

/**
 * Editorial block for one category: a feature beside a list, then two small
 * cards beside a second feature. `mirrored` swaps the sides so consecutive
 * sections alternate.
 */
export function CategorySection({
  category,
  stories,
  mirrored = false,
}: {
  category: CategorySlug;
  stories: ArticlePreview[];
  mirrored?: boolean;
}) {
  if (stories.length === 0) return null;
  const { label } = categoryMap[category];
  const [first, ...rest] = stories;
  const rows = rest.slice(0, 3);
  const pair = rest.slice(3, 5);
  const second = rest[5];
  const half = "(min-width: 1024px) 50vw, 100vw";

  return (
    <section aria-label={label} className="mx-auto max-w-6xl px-4 py-12 md:px-8">
      <SectionHeading title={label} />

      <div className="mt-8 grid gap-x-8 gap-y-10 lg:grid-cols-2">
        <div className={mirrored ? "lg:order-2" : ""}>
          <StoryCard story={first} size="lg" excerpt sizes={half} />
        </div>
        <ul className="space-y-6">
          {rows.map((story) => (
            <li key={story.slug}>
              <StoryRow story={story} />
            </li>
          ))}
        </ul>
      </div>

      {pair.length > 0 && (
        <div className="mt-10 grid gap-x-8 gap-y-10 lg:grid-cols-2">
          <div className={`grid grid-cols-2 content-start gap-x-5 md:gap-x-7 ${mirrored ? "lg:order-2" : ""}`}>
            {pair.map((story) => (
              <StoryCard key={story.slug} story={story} sizes="(min-width: 1024px) 25vw, 50vw" />
            ))}
          </div>
          {second && <StoryCard story={second} size="lg" sizes={half} />}
        </div>
      )}

      <MoreLink href={`/category/${category}`} label={`More ${label}`} />
    </section>
  );
}
