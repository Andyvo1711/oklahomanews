import Link from "next/link";
import { site } from "@/config/site";
import { categories } from "@/config/categories";
import { formatEditionDate } from "@/lib/dates";
import { MobileNav } from "@/components/MobileNav";
import { SearchToggle } from "@/components/SearchToggle";

const NAV_LINKS = [
  ...categories.map((c) => ({ href: `/category/${c.slug}`, label: c.label })),
  { href: "/regions", label: "Regions" },
  { href: "/latest", label: "Latest" },
];

export function SiteHeader() {
  return (
    <header className="relative border-b border-border-stone bg-canvas-white">
      <div className="h-[3px] bg-red-earth" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        {/* Masthead */}
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 py-4 lg:pb-2 lg:pt-6">
          <div>
            <MobileNav links={NAV_LINKS} />
            <span className="hidden text-xs text-muted-gray lg:inline">{formatEditionDate()}</span>
          </div>
          <div className="text-center">
            <Link
              href="/"
              className="font-serif-heading whitespace-nowrap text-xl font-semibold uppercase tracking-tight text-storm-charcoal md:text-4xl lg:text-5xl"
            >
              {site.name}
            </Link>
            <p className="mt-1 hidden text-[11px] uppercase tracking-[0.2em] text-muted-gray sm:block">
              {site.tagline}
            </p>
          </div>
          <div className="flex justify-end">
            <SearchToggle />
          </div>
        </div>

        <nav aria-label="Primary navigation" className="hidden lg:block">
          <ul className="flex flex-wrap justify-center gap-x-5 py-3 text-[11px] font-semibold uppercase tracking-[0.06em]">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-storm-charcoal hover:text-red-earth">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
