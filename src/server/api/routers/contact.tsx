import { TRPCError } from "@trpc/server";
import { z } from "zod";

import { ContactConfirmation } from "~/emails/contact-confirmation";
import { ContactNotification } from "~/emails/contact-notification";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";
import { mailboxes, resend } from "~/server/email";

const contactInput = z.object({
  name: z.string().min(1).max(120),
  email: z.string().email().max(200),
  phone: z.string().max(30).optional(),
  business: z.string().max(160).optional(),
  message: z.string().min(10).max(5000),
  /**
   * Honeypot. Real people never see this field, so anything in it is a
   * bot. We answer with a normal success so the bot has no signal to
   * tune against.
   */
  company: z.string().max(200).optional(),
});

/** Michigan time, spelled out — this is the timestamp Andrew reads. */
function stamp(): string {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "America/Detroit",
  }).format(new Date());
}

export const contactRouter = createTRPCRouter({
  submit: publicProcedure
    .input(contactInput)
    .mutation(async ({ input }) => {
      const { company, ...lead } = input;

      if (company && company.trim().length > 0) {
        return { ok: true };
      }

      const { to, from } = mailboxes();
      const mailer = resend();

      // Sent together: the lead notification is what must not fail, the
      // visitor's receipt is a courtesy. allSettled so a bounced receipt
      // can't sink a real lead.
      const [notification, confirmation] = await Promise.allSettled([
        mailer.emails.send({
          from,
          to,
          replyTo: lead.email,
          subject: `New inquiry — ${lead.name}${
            lead.business ? ` (${lead.business})` : ""
          }`,
          react: (
            <ContactNotification
              name={lead.name}
              email={lead.email}
              phone={lead.phone}
              business={lead.business}
              message={lead.message}
              submittedAt={stamp()}
            />
          ),
        }),
        mailer.emails.send({
          from,
          to: lead.email,
          replyTo: to,
          subject: "Got your message — Alvarez Webworks",
          react: (
            <ContactConfirmation name={lead.name} message={lead.message} />
          ),
        }),
      ]);

      // The SDK reports API-level failures on `error` rather than throwing,
      // so a fulfilled promise is not on its own a delivered email.
      const notificationError =
        notification.status === "rejected"
          ? notification.reason
          : notification.value.error;

      if (notificationError) {
        console.error("[contact.submit] notification failed:", notificationError);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Could not send your message. Please email or call instead.",
        });
      }

      if (confirmation.status === "rejected" || confirmation.value.error) {
        console.error(
          "[contact.submit] confirmation to sender failed:",
          confirmation.status === "rejected"
            ? confirmation.reason
            : confirmation.value.error,
        );
      }

      return { ok: true };
    }),
});
