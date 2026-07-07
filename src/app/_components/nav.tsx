"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { SITE } from "~/content";

const LINKS = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
] as const;

const OVERLAY_ID = "mobile-menu";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // route change closes the menu
  useEffect(() => setOpen(false), [pathname]);

  // Body scroll lock while the overlay is open — restore whatever value
  // was there before (defensively, in case something else set it).
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  // inert on the rest of the page while the overlay is open. This is a
  // belt-and-braces addition on top of aria-modal + the hand-rolled focus
  // trap below (which are the primary guarantees) — if #main / the footer
  // / the lofi player aren't reachable via getElementById for any reason,
  // we simply skip it rather than throw; aria-modal + the trap still fully
  // contain both assistive tech and keyboard focus on their own.
  useEffect(() => {
    if (!open) return;
    const siblings = [
      document.getElementById("main"),
      document.querySelector("footer"),
    ].filter((el): el is HTMLElement => el !== null);
    for (const el of siblings) el.setAttribute("inert", "");
    return () => {
      for (const el of siblings) el.removeAttribute("inert");
    };
  }, [open]);

  // Move focus into the overlay on open; the effect above already flips
  // `open` back on route change / Escape, so this only fires on genuine
  // opens.
  useEffect(() => {
    if (open) closeRef.current?.focus();
  }, [open]);

  // Escape closes + returns focus to the trigger; Tab/Shift+Tab are
  // trapped within the overlay's focusable elements (small hand-rolled
  // trap, no dependency).
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }

      if (e.key !== "Tab") return;

      const root = overlayRef.current;
      if (!root) return;
      const focusables = Array.from(
        root.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter((el) => el.offsetParent !== null);
      if (focusables.length === 0) return;

      const first = focusables[0]!;
      const last = focusables[focusables.length - 1]!;
      const active = document.activeElement;

      if (e.shiftKey) {
        if (active === first || !root.contains(active)) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (active === last || !root.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <div
        className={`frosted w-full max-w-6xl rounded-2xl transition-shadow duration-300 ${
          scrolled || open ? "shadow-[0_4px_20px_rgba(0,0,0,0.4)]" : ""
        }`}
      >
        <nav
          aria-label="Main"
          className="flex items-center justify-between gap-8 px-6 py-3 md:px-8"
        >
          {/* wordmark */}
          <Link href="/" className="font-display text-sm font-semibold lowercase text-fg shrink-0">
            alvarez webworks
          </Link>

          {/* desktop nav links */}
          <ul className="hidden items-center gap-8 md:flex flex-1 justify-center">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={pathname === l.href ? "page" : undefined}
                  className={`font-mono text-xs tracking-wider uppercase transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                    pathname.startsWith(l.href) ? "text-accent" : "text-body"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* desktop CTA */}
          <div className="hidden md:flex shrink-0">
            <style>{`
              .segmented-cta {
                display: inline-flex;
                align-items: stretch;
                border-radius: 9999px;
                border: 1px solid var(--line-strong);
                background: transparent;
                overflow: hidden;
                transition: border-color 150ms ease, color 150ms ease;
              }
              .segmented-cta:hover,
              .segmented-cta:focus-visible {
                border-color: var(--accent);
                color: var(--accent);
              }
              .segmented-cta-label {
                display: flex;
                align-items: center;
                padding: 0.55rem 1.1rem;
                font-family: var(--font-mono);
                font-size: 0.72rem;
                font-weight: 500;
                letter-spacing: 0.08em;
                text-transform: uppercase;
                color: inherit;
              }
              .segmented-cta-divider {
                width: 1px;
                background-color: var(--line-strong);
                transition: background-color 150ms ease;
                align-self: stretch;
              }
              .segmented-cta:hover .segmented-cta-divider,
              .segmented-cta:focus-visible .segmented-cta-divider {
                background-color: var(--accent);
              }
              .segmented-cta-arrow {
                display: flex;
                align-items: center;
                padding: 0 0.85rem;
                color: inherit;
                transition: transform 150ms ease;
              }
              @media (prefers-reduced-motion: reduce) {
                .segmented-cta-arrow {
                  transition: none;
                }
              }
              .segmented-cta:hover .segmented-cta-arrow {
                transform: translateX(2px);
              }
            `}</style>
            <Link href="/contact" className="segmented-cta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
              <span className="segmented-cta-label">Let&apos;s talk</span>
              <span className="segmented-cta-divider" />
              <span className="segmented-cta-arrow" aria-hidden="true">→</span>
            </Link>
          </div>

          {/* mobile toggle */}
          <button
            ref={triggerRef}
            type="button"
            className="nav-hamburger md:hidden flex min-h-11 min-w-11 items-center justify-center text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            aria-expanded={open}
            aria-controls={OVERLAY_ID}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {open ? (
                <>
                  <line x1="5" y1="5" x2="19" y2="19" />
                  <line x1="19" y1="5" x2="5" y2="19" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </nav>
      </div>

      {/* mobile full-page overlay menu — conditionally mounted so the
          entry animation runs fresh on every open; no exit animation,
          instant close is fine (see task brief). */}
      {open && (
        <div
          id={OVERLAY_ID}
          ref={overlayRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="nav-overlay fixed inset-0 z-[60] flex flex-col bg-dusk md:hidden"
        >
          <style>{`
            @keyframes nav-overlay-fade {
              from { opacity: 0; }
              to   { opacity: 1; }
            }
            @keyframes nav-link-rise {
              from { opacity: 0; transform: translateY(12px); }
              to   { opacity: 1; transform: translateY(0); }
            }
            .nav-overlay {
              animation: nav-overlay-fade 180ms ease-out both;
            }
            .nav-overlay-link {
              animation: nav-link-rise 220ms ease-out both;
            }
            .segmented-cta-mobile {
              transition: border-color 150ms ease, color 150ms ease;
            }
            .segmented-cta-mobile:hover,
            .segmented-cta-mobile:focus-visible {
              border-color: var(--accent);
              color: var(--accent);
            }
            .segmented-cta-mobile:hover > span:nth-child(2),
            .segmented-cta-mobile:focus-visible > span:nth-child(2) {
              background-color: var(--accent);
            }
            @media (prefers-reduced-motion: reduce) {
              .nav-overlay,
              .nav-overlay-link {
                animation: none !important;
              }
            }
          `}</style>

          <div
            className="flex flex-col h-full"
            style={{
              paddingTop: "env(safe-area-inset-top)",
              paddingBottom: "env(safe-area-inset-bottom)",
              paddingLeft: "env(safe-area-inset-left)",
              paddingRight: "env(safe-area-inset-right)",
            }}
          >
            {/* top row — wordmark + close */}
            <div className="flex items-center justify-between px-6 py-4">
              <Link
                href="/"
                className="font-display text-sm font-semibold lowercase text-fg"
              >
                alvarez webworks
              </Link>
              <button
                ref={closeRef}
                type="button"
                className="flex min-h-11 min-w-11 items-center justify-center text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="26"
                  height="26"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <line x1="5" y1="5" x2="19" y2="19" />
                  <line x1="19" y1="5" x2="5" y2="19" />
                </svg>
              </button>
            </div>

            {/* link stack */}
            <ul className="flex flex-1 flex-col justify-center gap-2 px-6">
              {LINKS.map((l, i) => {
                const current = pathname === l.href || pathname.startsWith(`${l.href}/`);
                return (
                  <li
                    key={l.href}
                    className="nav-overlay-link"
                    style={{ animationDelay: `${(i + 1) * 40}ms` }}
                  >
                    <Link
                      href={l.href}
                      aria-current={current ? "page" : undefined}
                      className={`font-display block w-full py-3 text-3xl font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                        current ? "text-accent" : "text-fg"
                      }`}
                    >
                      {l.label}
                    </Link>
                  </li>
                );
              })}
              <li
                className="nav-overlay-link pt-4"
                style={{ animationDelay: `${(LINKS.length + 1) * 40}ms` }}
              >
                <Link
                  href="/contact"
                  className="segmented-cta-mobile inline-flex w-full items-center justify-center rounded-full border border-line-strong bg-transparent overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <span className="flex-1 flex items-center justify-center py-4 font-mono text-base uppercase tracking-wider text-fg">
                    Let&apos;s talk
                  </span>
                  <span className="w-px h-12 bg-line-strong" />
                  <span className="flex items-center justify-center px-4 py-4 text-fg text-base" aria-hidden="true">
                    →
                  </span>
                </Link>
              </li>
            </ul>

            {/* phone / email — bottom of overlay */}
            <div
              className="nav-overlay-link flex flex-col items-center gap-1 px-6 pb-6 text-center"
              style={{ animationDelay: `${(LINKS.length + 2) * 40}ms` }}
            >
              <a
                href={SITE.phoneHref}
                className="text-sm text-muted-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {SITE.phone}
              </a>
              <a
                href={`mailto:${SITE.email}`}
                className="text-sm text-muted-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {SITE.email}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
