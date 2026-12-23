import type { Metadata } from "next";
import { regions } from "@/config/regions";
import { getRecentArticlesForRegion } from "@/lib/regions";
import { SectionHeading, StoryCard, StoryRow } from "@/components/Cards";
import { site } from "@/config/site";
import type { ArticlePreview } from "@/types/article";

export const metadata: Metadata = {
  title: "Regions",
  description: `Explore ${site.name} coverage by region, from Oklahoma City and Tulsa to the state's rural and tribal communities.`,
  alternates: { canonical: "/regions" },
};

/** Feature beside a short list; alternate regions swap sides. */
function RegionStories({ articles, mirrored }: { articles: ArticlePreview[]; mirrored: boolean }) {
  const [main, ...rest] = articles;
  if (!main) {
    return <p className="text-sm text-muted-gray">No stories are available for this region yet.</p>;
  }
  return (
    <div className="grid gap-x-8 gap-y-10 lg:grid-cols-2">
      <div className={mirrored ? "lg:order-2" : ""}>
        <StoryCard story={main} size="lg" excerpt />
      </div>
      <ul className="space-y-6">
        {rest.map((story) => (
          <li key={story.slug}>
            <StoryRow story={story} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function RegionsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:px-8">
      <SectionHeading as="h1" title="Regions" />
      <p className="mt-4 max-w-2xl text-base text-muted-gray">
        Oklahoma News organizes its coverage by region, from the state capital to the ranchland
        and tribal communities along its borders.
      </p>

      <nav aria-label="Region jump links" className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-y border-border-stone py-4">
        {regions.map((region) => (
          <a key={region.slug} href={`#${region.slug}`} className="text-sm font-medium text-prairie-blue hover:text-deep-sky">
            {region.label}
          </a>
        ))}
      </nav>

      <div className="mt-10 flex flex-col gap-14">
        {regions.map((region, index) => (
          <section
            key={region.slug}
            id={region.slug}
            aria-labelledby={`${region.slug}-heading`}
            className="border-t border-border-stone pt-10"
          >
            <h2 id={`${region.slug}-heading`} className="font-serif-heading text-3xl text-storm-charcoal">
              {region.label}
            </h2>
            <p className="mb-8 mt-2 max-w-2xl text-sm text-muted-gray">{region.shortDescription}</p>
            <RegionStories
              articles={getRecentArticlesForRegion(region.slug, 5)}
              mirrored={index % 2 === 1}
            />
          </section>
        ))}
      </div>
    </div>
  );
}
