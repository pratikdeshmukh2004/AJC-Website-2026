"use client";

import { useEffect, useId, useState, useSyncExternalStore, type FormEvent } from "react";
import { siteConfig } from "@/config/site";
import { ENQUIRY_ENDPOINT, cn, fig, submitEnquiry, u } from "@/lib/utils";

type Status = "idle" | "sending" | "sent" | "error";

const FIELDS = [
  { name: "name", label: "Please add your name here", autoComplete: "name" },
  { name: "message", label: "Your message", autoComplete: "off" },
  { name: "contact", label: "Your contact details", autoComplete: "email" },
] as const;

type FieldName = (typeof FIELDS)[number]["name"];

/** How long the "sent" confirmation stays up. */
const SENT_MESSAGE_MS = 6000;

const noopSubscribe = () => () => {};

/**
 * "Say Hello!" enquiry form (Figma: CONTACT US, node 2823:3089).
 *
 * The site is a static export, so there is no server of our own. Submissions
 * are POSTed to `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` (a Google Apps Script web
 * app that appends a row to a Google Sheet and emails apeksha@apekshajain.in;
 * see README → Contact form). It's sent as a text/plain "no-cors" request:
 * Apps Script can't answer a CORS preflight, and its redirect response has no
 * CORS headers, so the reply can't be read (see submitEnquiry in lib/utils).
 *
 * `mobile` sizes the form from the 390px mobile frame (needs `--u` from the
 * page, 1 design px). The page renders it once per layout, so ids carry useId.
 *
 * If the endpoint isn't configured, the form falls back to opening the
 * visitor's mail app with the message pre-filled.
 */
export function ContactForm({ mobile = false }: { mobile?: boolean }) {
  const uid = useId();
  // Desktop value from the 1920 frame, or the mobile design px.
  const size = (desktop: string, mobilePx: number) => (mobile ? u(mobilePx) : desktop);
  const [status, setStatus] = useState<Status>("idle");
  // False in the server HTML, true once React has hydrated. Until then Send is
  // disabled: a click before hydration would trigger the browser's native
  // submit and reload the page.
  const ready = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );

  // Hide the confirmation after a few seconds.
  useEffect(() => {
    if (status !== "sent") return;
    const t = setTimeout(() => setStatus("idle"), SENT_MESSAGE_MS);
    return () => clearTimeout(t);
  }, [status]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    // Honeypot: real visitors never see or fill this field.
    if (data.get("company")) return;

    const values = Object.fromEntries(
      FIELDS.map((f) => [f.name, String(data.get(f.name) ?? "").trim()]),
    ) as Record<FieldName, string>;

    if (!ENQUIRY_ENDPOINT) {
      const subject = `Hello from ${values.name}`;
      const body = `${values.message}\n\nContact: ${values.contact}`;
      window.location.href = `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(
        subject,
      )}&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus("sending");
    try {
      // The reply is opaque, so only a network failure lands in catch.
      await submitEnquiry(values);
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const fieldClass = cn(
    "font-helvetica-regular block w-full resize-none border-0 border-b-[length:var(--rule)] bg-transparent text-center text-taupe uppercase placeholder:text-[#9b9484] focus-visible:border-[#836b43] focus-visible:outline-none",
    mobile ? "border-[#957d54]" : "border-[#c2b7a2]",
  );

  return (
    <form
      onSubmit={onSubmit}
      // Typing again clears an old confirmation or error.
      onInput={() => status !== "idle" && status !== "sending" && setStatus("idle")}
      noValidate={false}
      aria-label="Say hello"
      className="flex w-full flex-col items-center"
      style={{
        // Underline thickness: 4px at the 1920px design width.
        ["--rule" as string]: mobile ? "1px" : fig(4, "2px"),
        // 190 in the mobile frame, but "Please add your name here" needs a little more.
        maxWidth: size(fig(647, "20rem"), 206),
        marginTop: size(fig(105, "2.5rem"), 1),
        // The mobile frame centres the form 2px right of the page centre.
        marginLeft: mobile ? u(4) : undefined,
      }}
    >
      {FIELDS.map((f, i) => {
        const shared = {
          id: `${uid}-${f.name}`,
          name: f.name,
          required: true,
          placeholder: f.label,
          autoComplete: f.autoComplete,
          className: fieldClass,
          style: {
            fontSize: size(fig(23, "0.95rem"), 12.3),
            letterSpacing: "0.02em",
            lineHeight: size(fig(26, "1.25rem"), 14),
            // 45 + 26 line + 11 + 4 rule = the 86px field pitch in Figma.
            paddingTop: size(fig(45, "1.25rem"), 30.5),
            // The first mobile field sits 4px higher above its rule.
            paddingBottom: size(fig(11, "0.5rem"), mobile && i === 0 ? 14 : 10),
          },
        };
        return (
          <div key={f.name} className="w-full">
            <label htmlFor={shared.id} className="sr-only">
              {f.label}
            </label>
            {f.name === "message" ? (
              // Grows with its content (field-sizing), so it reads like the
              // single-line design until the visitor writes more.
              <textarea
                {...shared}
                rows={1}
                className={cn(shared.className, "[field-sizing:content]")}
              />
            ) : (
              <input {...shared} type="text" />
            )}
          </div>
        );
      })}

      {/* Honeypot, hidden from people and assistive tech */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <button
        type="submit"
        disabled={!ready || status === "sending"}
        className={cn(
          "font-helvetica-regular hover:bg-taupe-dark cursor-pointer rounded-full text-[#fdfbf4] uppercase transition-colors disabled:cursor-wait disabled:opacity-70",
          mobile ? "bg-[#957d54]" : "bg-[#836b43]",
        )}
        style={{
          marginTop: size(fig(65, "2rem"), 43),
          width: size(fig(249, "9rem"), 125),
          height: size(fig(55, "2.75rem"), 28),
          fontSize: size(fig(23, "0.95rem"), 12.3),
          letterSpacing: "0.02em",
        }}
      >
        {status === "sending" ? "Sending…" : "Send"}
      </button>

      <p
        role="status"
        aria-live="polite"
        className="font-helvetica-regular text-taupe text-center empty:hidden"
        style={{ marginTop: size(fig(20, "1rem"), 12), fontSize: size(fig(20, "0.9rem"), 12) }}
      >
        {status === "sent"
          ? "Thank you, your message has been sent. We'll be in touch soon."
          : null}
        {status === "error" ? (
          <>
            Something went wrong. Please write to us at{" "}
            <a className="underline" href={`mailto:${siteConfig.contactEmail}`}>
              {siteConfig.contactEmail}
            </a>
            .
          </>
        ) : null}
      </p>
    </form>
  );
}
