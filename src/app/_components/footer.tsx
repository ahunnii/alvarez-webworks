import Link from "next/link";

import { SITE } from "~/content";

export function SiteFooter() {
  return (
    <footer className="border-t border-line-strong bg-dusk">
      <div className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
        {/* top row: wordmark + contact squares */}
        <div className="flex items-start justify-between gap-8 pb-8 border-b border-line">
          {/* wordmark */}
          <p className="font-display text-2xl font-semibold lowercase text-fg shrink-0">
            alvarez webworks
          </p>

          {/* contact squares: phone + email */}
          <div className="flex gap-3 shrink-0">
            {/* phone */}
            <a
              href={SITE.phoneHref}
              aria-label="Call or text"
              className="flex flex-col items-center justify-center w-20 h-20 rounded-xl border border-line-strong hover:border-accent transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5 text-body"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span className="font-mono text-[10px] font-medium letter-spacing tracking-wide uppercase mt-1 text-muted-2">
                Call
              </span>
            </a>

            {/* email */}
            <a
              href={`mailto:${SITE.email}`}
              aria-label="Send email"
              className="flex flex-col items-center justify-center w-20 h-20 rounded-xl border border-line-strong hover:border-accent transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5 text-body"
              >
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <span className="font-mono text-[10px] font-medium letter-spacing tracking-wide uppercase mt-1 text-muted-2">
                Email
              </span>
            </a>
          </div>
        </div>

        {/* bottom row: nav links + copyright */}
        <div className="flex items-end justify-between gap-8 pt-8">
          {/* footer nav */}
          <nav aria-label="Footer" className="flex-1">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs font-medium letter-spacing tracking-wide uppercase">
              {[
                ["/services", "Services"],
                ["/pricing", "Pricing"],
                ["/work", "Work"],
                ["/about", "About"],
                ["/contact", "Contact"],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link
                    href={href!}
                    className="text-body hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* copyright */}
          <p className="font-sans text-xs text-muted-2 text-right shrink-0">
            © {new Date().getFullYear()} Alvarez Webworks LLC · {SITE.region}
          </p>
        </div>
      </div>
    </footer>
  );
}
