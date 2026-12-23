import Link from "next/link";
import { StoryRow } from "@/components/Cards";
import type { ArticlePreview } from "@/types/article";

const TONES = {
  clay: { panel: "bg-tint-clay", bar: "bg-red-earth" },
  wheat: { panel: "bg-tint-wheat", bar: "bg-wheat" },
  sky: { panel: "bg-tint-sky", bar: "bg-prairie-blue" },
};

/** Tinted panel: introduction on the left, a short story list on the right. */
export function CollectionBlock({
  title,
  description,
  href,
  stories,
  tone,
  kicker = "region",
}: {
  title: string;
  description: string;
  href: string;
  stories: ArticlePreview[];
  tone: keyof typeof TONES;
  kicker?: "category" | "region";
}) {
  if (stories.length === 0) return null;

  return (
    <section aria-label={title} className="mx-auto max-w-6xl px-4 py-6 md:px-8">
      <div className={`grid gap-8 p-6 md:p-8 lg:grid-cols-2 ${TONES[tone].panel}`}>
        <div>
          <h2 className="font-serif-heading text-3xl text-storm-charcoal">{title}</h2>
          <div className={`mt-4 h-2 w-12 ${TONES[tone].bar}`} aria-hidden="true" />
          <p className="mt-5 max-w-md text-sm leading-relaxed text-storm-charcoal">{description}</p>
          <Link
            href={href}
            className="mt-5 inline-block text-xs font-semibold uppercase tracking-[0.14em] text-storm-charcoal hover:text-prairie-blue"
          >
            View all <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
        <ul className="space-y-5">
          {stories.map((story) => (
            <li key={story.slug}>
              <StoryRow story={story} kicker={kicker} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
