/* ─────────────────────────────────────────────────────────
   Dev-only email preview — the react-email workflow without
   adding the react-email dev server as a dependency.

     /dev/emails?t=notification
     /dev/emails?t=confirmation

   Returns 404 in production so it never ships as a live route.
   ───────────────────────────────────────────────────────── */

import { render } from "@react-email/components";
import { type NextRequest } from "next/server";

import { ContactConfirmation } from "~/emails/contact-confirmation";
import { ContactNotification } from "~/emails/contact-notification";
import { env } from "~/env";

const SAMPLE = {
  name: "Jane Rivera",
  email: "jane@rivercitybakery.com",
  phone: "(989) 555-0123",
  business: "River City Bakery",
  message:
    "I run a bakery in Frankenmuth and our website is about ten years old.\n\nNobody can find our catering menu, and it looks broken on phones. We'd like something simple we can actually update ourselves.",
};

export async function GET(req: NextRequest) {
  if (env.NODE_ENV === "production") {
    return new Response("Not found", { status: 404 });
  }

  const which = req.nextUrl.searchParams.get("t") ?? "notification";

  const element =
    which === "confirmation" ? (
      <ContactConfirmation name={SAMPLE.name} message={SAMPLE.message} />
    ) : (
      <ContactNotification
        {...SAMPLE}
        submittedAt="Monday, August 10, 2026 at 4:12 PM"
      />
    );

  return new Response(await render(element), {
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}
