import "server-only";

import { Resend } from "resend";

import { env } from "~/env";

/**
 * Single Resend client for the server.
 *
 * Both accessors are lazy on purpose: `next build` runs with
 * SKIP_ENV_VALIDATION and no secrets present, so nothing may read
 * `env` at module-import time.
 */
let client: Resend | undefined;

export function resend(): Resend {
  client ??= new Resend(env.RESEND_API_KEY);
  return client;
}

/** Where contact-form mail goes, and who it comes from. */
export function mailboxes() {
  return {
    to: env.CONTACT_TO_EMAIL,
    from: env.CONTACT_FROM_EMAIL,
  };
}
