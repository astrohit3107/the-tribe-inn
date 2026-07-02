"use client";

import { useState, type FormEvent } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/lib/site";

/**
 * Contact / booking enquiry form.
 *
 * For a no-backend deploy this composes a pre-filled email via `mailto:` so it
 * works immediately on Vercel. To capture submissions server-side, swap the
 * `handleSubmit` body for a POST to Formspree, a Next.js route handler, or your
 * CMS/CRM of choice.
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? "").trim();

    const body = [
      `Name: ${get("name")}`,
      `Email: ${get("email")}`,
      `Phone: ${get("phone")}`,
      `Check-in: ${get("checkin")}`,
      `Check-out: ${get("checkout")}`,
      `Guests: ${get("guests")}`,
      `Interest: ${get("interest")}`,
      "",
      "Message:",
      get("message"),
    ].join("\n");

    const mailto = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
      `Booking enquiry — ${get("name")}`,
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    setSent(true);
  };

  if (sent) {
    return (
      <div className="flex h-full min-h-[24rem] flex-col items-center justify-center rounded-4xl border border-forest/10 bg-cream p-10 text-center shadow-soft">
        <CheckCircle2 className="h-14 w-14 text-forest" strokeWidth={1.5} />
        <h3 className="mt-6 font-serif text-2xl text-forest-deep">Your email is ready to send</h3>
        <p className="mt-3 max-w-sm text-stone">
          We&rsquo;ve opened your email app with the enquiry pre-filled. Prefer to chat? WhatsApp or call us
          any time — we usually reply within a few hours.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-6 text-sm font-medium text-forest link-underline"
        >
          ← Edit the form
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-4xl border border-forest/10 bg-cream p-8 shadow-soft sm:p-10"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" name="name" required autoComplete="name" />
        <Field label="Email" name="email" type="email" required autoComplete="email" />
        <Field label="Phone / WhatsApp" name="phone" type="tel" autoComplete="tel" />
        <Field label="Number of guests" name="guests" type="number" min={1} defaultValue={2} />
        <Field label="Check-in" name="checkin" type="date" />
        <Field label="Check-out" name="checkout" type="date" />
      </div>

      <label className="mt-5 block">
        <span className="text-xs font-medium uppercase tracking-wide text-forest-soft">I&rsquo;m interested in</span>
        <select
          name="interest"
          defaultValue="A stay"
          className="mt-2 w-full rounded-2xl border border-forest/15 bg-cream-light px-4 py-3 text-sm text-forest-deep outline-none transition focus:border-forest"
        >
          <option>A stay</option>
          <option>Stargazing Expedition</option>
          <option>Yoga Retreat</option>
          <option>Adventure Expedition</option>
          <option>The Café</option>
          <option>Something else</option>
        </select>
      </label>

      <label className="mt-5 block">
        <span className="text-xs font-medium uppercase tracking-wide text-forest-soft">Message</span>
        <textarea
          name="message"
          rows={4}
          placeholder="Tell us about your trip, dates and anything we can help with…"
          className="mt-2 w-full resize-none rounded-2xl border border-forest/15 bg-cream-light px-4 py-3 text-sm text-forest-deep outline-none transition placeholder:text-stone/60 focus:border-forest"
        />
      </label>

      <button
        type="submit"
        className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-8 py-4 text-sm font-medium text-cream-light shadow-soft transition-all duration-500 ease-luxe hover:bg-forest-deep hover:shadow-lift"
      >
        <Send className="h-4 w-4" /> Send Enquiry
      </button>
      <p className="mt-4 text-center text-xs text-stone">
        We respect your privacy. Your details are only used to respond to your enquiry.
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  ...rest
}: {
  label: string;
  name: string;
  type?: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="text-xs font-medium uppercase tracking-wide text-forest-soft">{label}</span>
      <input
        name={name}
        type={type}
        className="mt-2 w-full rounded-2xl border border-forest/15 bg-cream-light px-4 py-3 text-sm text-forest-deep outline-none transition placeholder:text-stone/60 focus:border-forest"
        {...rest}
      />
    </label>
  );
}
