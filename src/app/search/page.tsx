import type { Metadata } from "next";
import { searchArticles } from "@/lib/search";
import { SectionHeading, StoryGrid } from "@/components/Cards";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Search",
  description: `Search Oklahoma stories from ${site.name}.`,
  alternates: { canonical: "/search" },
};

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q } = await searchParams;
  const query = (q ?? "").trim();
  const results = query ? searchArticles(query) : [];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:px-8">
      <SectionHeading as="h1" title="Search" />

      <form action="/search" method="get" className="mt-6" role="search">
        <label htmlFor="search-page-input" className="sr-only">
          Search Oklahoma stories
        </label>
        <input
          id="search-page-input"
          name="q"
          type="search"
          defaultValue={query}
          placeholder="Search Oklahoma stories"
          className="w-full border border-border-stone bg-canvas-white px-4 py-3 text-lg text-storm-charcoal focus:outline-none focus-visible:ring-2 focus-visible:ring-deep-sky"
        />
      </form>

      <div className="mt-6 border-t border-border-stone" />

      <div className="mt-8">
        {!query && (
          <p className="text-base text-muted-gray">Enter a keyword to search Oklahoma stories.</p>
        )}

        {query && results.length === 0 && (
          <p className="text-base text-muted-gray">No stories matched your search.</p>
        )}

        {results.length > 0 && <StoryGrid stories={results} />}
      </div>
    </div>
  );
}
