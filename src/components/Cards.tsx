import Link from "next/link";
import { ArticleImage } from "@/components/ArticleImage";
import { categoryMap } from "@/config/categories";
import { regionMap } from "@/config/regions";
import type { ArticlePreview } from "@/types/article";

/** Small uppercase label shown above a headline. */
function Kicker({ story, by }: { story: ArticlePreview; by: "category" | "region" }) {
  const label =
    by === "region"
      ? regionMap[story.region]?.label ?? story.region
      : categoryMap[story.category]?.label ?? story.category;
  return (
    <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-red-earth">
      {label}
    </span>
  );
}

const TITLE_SIZES = {
  xl: "text-3xl leading-tight md:text-[2.5rem] md:leading-[1.15]",
  lg: "text-2xl leading-snug md:text-[1.75rem]",
  md: "text-xl leading-snug",
};

interface StoryCardProps {
  story: ArticlePreview;
  size?: keyof typeof TITLE_SIZES;
  excerpt?: boolean;
  kicker?: "category" | "region";
  as?: "h1" | "h2" | "h3";
  sizes?: string;
  preload?: boolean;
  aspectClassName?: string;
}

/** Image-on-top card: the basic unit of every grid. */
export function StoryCard({
  story,
  size = "md",
  excerpt = false,
  kicker = "category",
  as: Heading = "h3",
  sizes,
  preload,
  aspectClassName,
}: StoryCardProps) {
  return (
    <Link href={`/article/${story.slug}`} className="group block">
      <ArticleImage
        src={story.coverImage}
        alt={story.title}
        sizes={sizes}
        preload={preload}
        aspectClassName={aspectClassName}
      />
      <div className="mt-4">
        <Kicker story={story} by={kicker} />
        <Heading
          className={`font-serif-heading mt-2 text-storm-charcoal group-hover:text-prairie-blue ${TITLE_SIZES[size]}`}
        >
          {story.title}
        </Heading>
        {excerpt && (
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-gray">
            {story.excerpt}
          </p>
        )}
      </div>
    </Link>
  );
}

/** Thumbnail-left row used in side lists. */
export function StoryRow({
  story,
  kicker = "category",
}: {
  story: ArticlePreview;
  kicker?: "category" | "region";
}) {
  return (
    <Link href={`/article/${story.slug}`} className="group flex items-start gap-4 md:gap-5">
      <div className="w-28 shrink-0 sm:w-40">
        <ArticleImage src={story.coverImage} alt={story.title} aspectClassName="aspect-[4/3]" sizes="160px" />
      </div>
      <div className="min-w-0">
        <Kicker story={story} by={kicker} />
        <h3 className="font-serif-heading mt-1.5 text-base leading-snug text-storm-charcoal group-hover:text-prairie-blue md:text-lg">
          {story.title}
        </h3>
      </div>
    </Link>
  );
}

/** Three-up card grid used by the archive pages. */
export function StoryGrid({ stories }: { stories: ArticlePreview[] }) {
  return (
    <ul className="grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {stories.map((story) => (
        <li key={story.slug}>
          <StoryCard story={story} excerpt sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
        </li>
      ))}
    </ul>
  );
}

/** Large serif heading with a vertical accent bar. */
export function SectionHeading({ title, as: Heading = "h2" }: { title: string; as?: "h1" | "h2" }) {
  return (
    <div className="flex items-stretch gap-4">
      <span className="w-2 shrink-0 bg-wheat" aria-hidden="true" />
      <Heading className="font-serif-heading py-0.5 text-3xl text-storm-charcoal md:text-4xl">
        {title}
      </Heading>
    </div>
  );
}

/** Hairline plus centered "More …" link that closes a section. */
export function MoreLink({ href, label }: { href: string; label: string }) {
  return (
    <div className="mt-10 border-t border-border-stone pt-5 text-center">
      <Link
        href={href}
        className="text-xs font-semibold uppercase tracking-[0.14em] text-storm-charcoal hover:text-prairie-blue"
      >
        {label} <span aria-hidden="true">&rarr;</span>
      </Link>
    </div>
  );
}
