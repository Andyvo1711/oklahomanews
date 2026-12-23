import Link from "next/link";
import { site } from "@/config/site";
import { categories } from "@/config/categories";
import { regions } from "@/config/regions";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-storm-charcoal">
      <div className="mx-auto max-w-6xl px-4 py-10 md:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div>
            <p className="font-serif-heading text-2xl font-semibold uppercase tracking-tight text-canvas-white">
              Oklahoma News
            </p>
            <p className="mt-2 max-w-xs text-sm text-cloud-gray/80">
              {site.supportingLine}
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-wheat">Categories</h2>
            <ul className="mt-3 space-y-2">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/category/${category.slug}`}
                    className="text-sm text-cloud-gray hover:text-canvas-white"
                  >
                    {category.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-wheat">Regions</h2>
            <ul className="mt-3 space-y-2">
              {regions.map((region) => (
                <li key={region.slug}>
                  <Link
                    href={`/regions#${region.slug}`}
                    className="text-sm text-cloud-gray hover:text-canvas-white"
                  >
                    {region.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-wheat">More</h2>
            <ul className="mt-3 space-y-2">
              <li>
                <Link href="/latest" className="text-sm text-cloud-gray hover:text-canvas-white">
                  Latest
                </Link>
              </li>
              <li>
                <Link href="/search" className="text-sm text-cloud-gray hover:text-canvas-white">
                  Search
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-canvas-white/20 pt-6">
          <p className="text-xs text-cloud-gray/80">
            &copy; {year} Oklahoma News. All rights reserved.
          </p>
          <p className="mt-2 max-w-2xl text-xs text-cloud-gray/80">
            Oklahoma News is an independent editorial publication. Stories are reported
            and edited for a general Oklahoma readership; business and community profiles
            may include illustrative composites unless otherwise noted.
          </p>
        </div>
      </div>
    </footer>
  );
}
