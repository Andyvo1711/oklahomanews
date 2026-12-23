"use client";

import { useState } from "react";
import Link from "next/link";

export function MobileNav({ links }: { links: { href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        onClick={() => setOpen((v) => !v)}
        className="border border-border-stone px-3 py-1.5 text-sm font-medium text-storm-charcoal focus:outline-none focus-visible:ring-2 focus-visible:ring-deep-sky"
      >
        {open ? "Close" : "Menu"}
      </button>

      {open && (
        <nav
          id="mobile-nav-panel"
          aria-label="Mobile navigation"
          className="absolute left-0 right-0 top-full z-40 border-t border-border-stone bg-canvas-white shadow-sm"
        >
          <ul className="flex flex-col divide-y divide-border-stone">
            {[{ href: "/", label: "Home" }, ...links].map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block px-4 py-3 text-sm font-medium text-storm-charcoal hover:text-prairie-blue"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
