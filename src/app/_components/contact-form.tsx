"use client";

import { useState, type FormEvent } from "react";

import { api } from "~/trpc/react";

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [clientError, setClientError] = useState<string | null>(null);

  const submit = api.contact.submit.useMutation({
    onSuccess: () => setStatus("sent"),
    onError: () => setStatus("error"),
  });

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setClientError(null);
    const data = new FormData(e.currentTarget);
    const payload = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      phone: String(data.get("phone") ?? "").trim() || undefined,
      business: String(data.get("business") ?? "").trim() || undefined,
      message: String(data.get("message") ?? "").trim(),
      // Honeypot — see the contact router. Left empty by real people.
      company: String(data.get("company") ?? "").trim() || undefined,
    };
    if (!payload.name || !payload.email || payload.message.length < 10) {
      setClientError(
        "Please fill in your name, email, and a few words about what you need.",
      );
      return;
    }
    setStatus("sending");
    submit.mutate(payload);
  }

  if (status === "sent") {
    return (
      <div role="status" className="card p-8">
        <p className="eyebrow">Message received</p>
        <p className="mt-4 text-lg font-semibold text-fg">
          Thanks — it&apos;s in my inbox.
        </p>
        <p className="mt-2 leading-relaxed text-body">
          You&apos;ll hear back from me personally by the next business day —
          often much sooner. If you sent this over the weekend, that means
          Monday.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="mb-2 block font-semibold text-fg">
            Your name <span className="text-accent" aria-hidden="true">*</span>
          </label>
          <input id="cf-name" name="name" type="text" required autoComplete="name" className="field" placeholder="Jane Rivera" />
        </div>
        <div>
          <label htmlFor="cf-email" className="mb-2 block font-semibold text-fg">
            Email <span className="text-accent" aria-hidden="true">*</span>
          </label>
          <input id="cf-email" name="email" type="email" required autoComplete="email" className="field" placeholder="jane@example.com" />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-phone" className="mb-2 block font-semibold text-fg">
            Phone <span className="text-sm font-normal text-muted-2">(if you&apos;d rather talk)</span>
          </label>
          <input id="cf-phone" name="phone" type="tel" autoComplete="tel" className="field" placeholder="(989) 555-0123" />
        </div>
        <div>
          <label htmlFor="cf-business" className="mb-2 block font-semibold text-fg">
            Business name <span className="text-sm font-normal text-muted-2">(optional)</span>
          </label>
          <input id="cf-business" name="business" type="text" autoComplete="organization" className="field" placeholder="River City Bakery" />
        </div>
      </div>
      <div>
        <label htmlFor="cf-message" className="mb-2 block font-semibold text-fg">
          What do you need? <span className="text-accent" aria-hidden="true">*</span>
        </label>
        <textarea
          id="cf-message"
          name="message"
          required
          minLength={10}
          rows={5}
          className="field resize-y"
          placeholder="A few plain words is perfect: “I run a bakery, my website is ten years old, and nobody can find our catering menu.”"
        />
      </div>

      {/* Honeypot: positioned off-screen rather than display:none, which
          the cruder bots know to skip. Hidden from assistive tech and
          from the tab order, so nobody who matters ever meets it. */}
      <div aria-hidden="true" className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="cf-company">Company (leave this empty)</label>
        <input id="cf-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div aria-live="polite" className="min-h-6 text-[15px]">
        {clientError && <p className="font-semibold text-danger">{clientError}</p>}
        {status === "error" && (
          <p className="font-semibold text-danger">
            Something hiccuped — please try again, or just call or email me directly.
          </p>
        )}
        {status === "sending" && <p className="font-sans text-muted-2">Sending…</p>}
      </div>

      <button type="submit" disabled={status === "sending"} className="btn btn-primary disabled:opacity-60">
        {status === "sending" ? "Sending…" : "Send it to Andrew"}
      </button>
    </form>
  );
}
