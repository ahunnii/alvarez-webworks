/* ─────────────────────────────────────────────────────────
   Shared look for every transactional email we send.

   Email clients strip <style> blocks, CSS variables and most
   modern layout, so nothing here can reference globals.css —
   these are plain inline styles that mirror the site palette
   by hand. Keep them in sync with src/styles/globals.css if
   the brand colors ever move.
   ───────────────────────────────────────────────────────── */

import {
  Body,
  Container,
  Head,
  Hr,
  Html,
  Link,
  Preview,
  Section,
  Text,
} from "@react-email/components";
import type { ReactNode } from "react";

import { SITE } from "~/content";

export const palette = {
  page: "#16151f", // --color-dusk-deep
  card: "#1f1f29", // --color-dusk
  inset: "#262633", // --color-dusk-2
  line: "#3b3b4d", // --color-dusk-line
  fg: "#f0ede6", // --color-moonmilk
  body: "#d8d4cc", // --body
  muted: "#a7a3b6", // --color-lavender-ash
  accent: "#e8955f", // --color-ember
} as const;

const displayFont =
  '"Baloo 2", "Trebuchet MS", "Segoe UI", ui-rounded, Helvetica, Arial, sans-serif';
export const sansFont =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Helvetica, Arial, sans-serif';

export const styles = {
  heading: {
    margin: "0",
    color: palette.fg,
    fontFamily: displayFont,
    fontSize: "24px",
    lineHeight: "1.25",
    fontWeight: 700,
  },
  eyebrow: {
    margin: "0 0 10px",
    color: palette.accent,
    fontFamily: sansFont,
    fontSize: "12px",
    lineHeight: "1.4",
    fontWeight: 700,
    letterSpacing: "0.08em",
    textTransform: "uppercase" as const,
  },
  text: {
    margin: "0 0 14px",
    color: palette.body,
    fontFamily: sansFont,
    fontSize: "16px",
    lineHeight: "1.6",
  },
  label: {
    margin: "0 0 4px",
    color: palette.muted,
    fontFamily: sansFont,
    fontSize: "12px",
    lineHeight: "1.4",
    fontWeight: 700,
    letterSpacing: "0.06em",
    textTransform: "uppercase" as const,
  },
  value: {
    margin: "0",
    color: palette.fg,
    fontFamily: sansFont,
    fontSize: "16px",
    lineHeight: "1.5",
    fontWeight: 600,
  },
  link: {
    color: palette.accent,
    textDecoration: "underline",
  },
  button: {
    display: "inline-block",
    backgroundColor: palette.accent,
    color: "#171717", // --color-ink, for contrast on ember
    fontFamily: sansFont,
    fontSize: "16px",
    fontWeight: 700,
    lineHeight: "1",
    padding: "14px 24px",
    borderRadius: "10px",
    textDecoration: "none",
  },
} as const;

/**
 * Outer chrome: dark page, centered card, signature footer.
 * `preview` is the inbox snippet shown next to the subject line.
 */
export function EmailLayout({
  preview,
  children,
}: {
  preview: string;
  children: ReactNode;
}) {
  return (
    <Html lang="en">
      <Head />
      <Preview>{preview}</Preview>
      <Body
        style={{
          margin: "0",
          padding: "24px 12px",
          backgroundColor: palette.page,
          fontFamily: sansFont,
        }}
      >
        <Container
          style={{
            maxWidth: "560px",
            margin: "0 auto",
            backgroundColor: palette.card,
            border: `1px solid ${palette.line}`,
            borderRadius: "16px",
            padding: "32px",
          }}
        >
          {children}

          <Hr
            style={{
              margin: "28px 0 20px",
              border: "none",
              borderTop: `1px solid ${palette.line}`,
            }}
          />

          <Section>
            <Text
              style={{
                margin: "0",
                color: palette.muted,
                fontFamily: sansFont,
                fontSize: "13px",
                lineHeight: "1.6",
              }}
            >
              {SITE.name} · {SITE.city}, Michigan
              <br />
              <Link href={SITE.phoneHref} style={styles.link}>
                {SITE.phone}
              </Link>
              {" · "}
              <Link href={`mailto:${SITE.email}`} style={styles.link}>
                {SITE.email}
              </Link>
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

/** One labeled fact in the submission summary. */
export function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <Section style={{ marginBottom: "16px" }}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{children}</Text>
    </Section>
  );
}
