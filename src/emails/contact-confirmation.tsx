/* ─────────────────────────────────────────────────────────
   The auto-reply the visitor gets, so they know the form
   actually did something. Voice matches src/content.ts:
   first person, plain language, no jargon, signed by Andrew.
   ───────────────────────────────────────────────────────── */

import { Link, Section, Text } from "@react-email/components";

import { SITE } from "~/content";

import { EmailLayout, palette, sansFont, styles } from "./theme";

export type ContactConfirmationProps = {
  name: string;
  message: string;
};

export function ContactConfirmation({
  name,
  message,
}: ContactConfirmationProps) {
  const firstName = name.split(" ")[0] ?? name;

  return (
    <EmailLayout preview="Got your message — I'll reply by the next business day.">
      <Text style={styles.eyebrow}>Message received</Text>
      <Text style={styles.heading}>Thanks, {firstName} — I got it.</Text>

      <Text style={{ ...styles.text, marginTop: "20px" }}>
        This is just the automatic “yes, it arrived” note. The real reply comes
        from me personally, by the next business day — if you sent this over the
        weekend, that means Monday.
      </Text>

      <Text style={styles.text}>
        If it&apos;s easier to just talk, call or text me at{" "}
        <Link href={SITE.phoneHref} style={styles.link}>
          {SITE.phone}
        </Link>
        . You&apos;ll get me, not a call center — same next-business-day rule.
      </Text>

      <Section
        style={{
          marginTop: "8px",
          backgroundColor: palette.inset,
          border: `1px solid ${palette.line}`,
          borderRadius: "12px",
          padding: "20px",
        }}
      >
        <Text style={styles.label}>What you sent</Text>
        <Text
          style={{
            margin: "0",
            color: palette.body,
            fontFamily: sansFont,
            fontSize: "15px",
            lineHeight: "1.65",
            whiteSpace: "pre-wrap",
          }}
        >
          {message}
        </Text>
      </Section>

      <Text style={{ ...styles.text, margin: "24px 0 0" }}>
        — {SITE.owner}
        <br />
        <span style={{ color: palette.muted, fontSize: "14px" }}>
          {SITE.name}
        </span>
      </Text>
    </EmailLayout>
  );
}

export default ContactConfirmation;
