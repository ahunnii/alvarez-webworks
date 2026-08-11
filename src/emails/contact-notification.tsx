/* ─────────────────────────────────────────────────────────
   The email Andrew gets when someone fills in the contact form.
   Optimized for skimming on a phone: who, how to reach them,
   what they said, one button to reply.
   ───────────────────────────────────────────────────────── */

import { Button, Link, Section, Text } from "@react-email/components";

import { EmailLayout, Field, palette, sansFont, styles } from "./theme";

export type ContactNotificationProps = {
  name: string;
  email: string;
  phone?: string;
  business?: string;
  message: string;
  /** Preformatted, in Michigan time — see the contact router. */
  submittedAt: string;
};

export function ContactNotification({
  name,
  email,
  phone,
  business,
  message,
  submittedAt,
}: ContactNotificationProps) {
  return (
    <EmailLayout preview={`${name} wants to talk — "${message.slice(0, 90)}"`}>
      <Text style={styles.eyebrow}>New contact form message</Text>
      <Text style={styles.heading}>{name} wants to talk</Text>
      <Text
        style={{
          margin: "8px 0 28px",
          color: palette.muted,
          fontFamily: sansFont,
          fontSize: "14px",
          lineHeight: "1.5",
        }}
      >
        {submittedAt}
      </Text>

      <Field label="Email">
        <Link href={`mailto:${email}`} style={styles.link}>
          {email}
        </Link>
      </Field>

      {phone ? (
        <Field label="Phone">
          <Link
            href={`tel:${phone.replace(/[^\d+]/g, "")}`}
            style={styles.link}
          >
            {phone}
          </Link>
        </Field>
      ) : null}

      {business ? <Field label="Business">{business}</Field> : null}

      <Section
        style={{
          marginTop: "8px",
          backgroundColor: palette.inset,
          border: `1px solid ${palette.line}`,
          borderRadius: "12px",
          padding: "20px",
        }}
      >
        <Text style={styles.label}>What they need</Text>
        <Text
          style={{
            margin: "0",
            color: palette.fg,
            fontFamily: sansFont,
            fontSize: "16px",
            lineHeight: "1.65",
            whiteSpace: "pre-wrap",
          }}
        >
          {message}
        </Text>
      </Section>

      <Section style={{ marginTop: "28px" }}>
        <Button
          href={`mailto:${email}?subject=${encodeURIComponent(
            "Re: your message to Alvarez Webworks",
          )}`}
          style={styles.button}
        >
          Reply to {name.split(" ")[0]}
        </Button>
      </Section>

      <Text
        style={{
          margin: "16px 0 0",
          color: palette.muted,
          fontFamily: sansFont,
          fontSize: "13px",
          lineHeight: "1.6",
        }}
      >
        Replying to this email works too — it goes straight to {email}.
      </Text>
    </EmailLayout>
  );
}

export default ContactNotification;
