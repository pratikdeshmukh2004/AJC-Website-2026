"use client";

import {
  useEffect,
  useId,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type FormEvent,
} from "react";
import { siteConfig } from "@/config/site";
import { ENQUIRY_ENDPOINT, at, cn, submitEnquiry, u } from "@/lib/utils";

// The phone form's "Current phase" choices, in the 390 frame's order (top to
// bottom). The first is selected by default, as in the design.
const PHONE_PHASES = ["Under Construction", "Hotel Re-brand", "New Launch", "Other (if any)"];

/**
 * "Write to Us" enquiry form for hotels.
 *
 * The site is a static export with no backend, so submissions are POSTed to
 * the same Google Apps Script endpoint as the Contact form (see submitEnquiry in
 * lib/utils). The script files them in a "Hospitality" tab and emails the
 * studio. If the endpoint isn't configured, submitting opens the visitor's mail
 * app with the enquiry pre-filled, addressed to `siteConfig.contactEmail`.
 *
 * Below xl the fields stack in normal flow. At xl every element sits at its
 * Figma coordinates on the page canvas (render inside it).
 */
type Status = "idle" | "sending" | "sent" | "error";

/** How long the "sent" confirmation stays up. */
const SENT_MESSAGE_MS = 6000;

const noopSubscribe = () => () => {};

/**
 * `mobile` lays the form out from the 390px frame (needs `--u` from the page):
 * fields sit at design-px offsets from the form's top edge.
 */
export function EnquiryForm({ mobile = false }: { mobile?: boolean }) {
  // Phones keep the design's radio dots; larger screens use the drop-down.
  const [phase, setPhase] = useState<string>(mobile ? PHONE_PHASES[0] : "");
  const phaseLabelId = useId();
  const email = siteConfig.contactEmail;
  const [status, setStatus] = useState<Status>("idle");
  // False in the server HTML, true once React has hydrated. Until then Submit is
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

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    // Honeypot: real visitors never see or fill this field.
    if (data.get("company")) return;

    const field = (name: string) => String(data.get(name) ?? "").trim();
    const values = {
      form: "hospitality",
      name: field("name"),
      email: field("email"),
      hotel: field("hotel"),
      phase,
      message: field("message"),
    };

    if (!ENQUIRY_ENDPOINT) {
      const body = [
        `Full name: ${values.name}`,
        `Email: ${values.email}`,
        `Hotel name & location: ${values.hotel}`,
        `Current phase: ${values.phase}`,
        "",
        values.message,
      ].join("\n");
      const subject = "AJC Hospitality enquiry";
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus("sending");
    try {
      // The reply is opaque, so only a network failure lands in catch.
      await submitEnquiry(values);
      setStatus("sent");
      form.reset();
      setPhase(mobile ? PHONE_PHASES[0] : "");
    } catch {
      setStatus("error");
    }
  }

  if (mobile) {
    // Underlined field: `top` is the line box's top, `rule` the underline's y.
    const field = (top: number, rule: number) => ({
      left: u(100),
      top: u(top),
      width: u(188),
      height: u(rule - top + 1),
      paddingBottom: u(rule - top - 14),
      fontSize: u(12),
      lineHeight: u(14),
    });
    const fieldClass =
      "font-helvetica-ui absolute box-border block resize-none overflow-hidden border-0 border-b border-solid border-[#957d54] bg-transparent p-0 text-center tracking-[0.04em] text-[#8b7f73] uppercase outline-none placeholder:text-[#9b9484]/80";
    return (
      <form
        onSubmit={onSubmit}
        onInput={() => status !== "idle" && status !== "sending" && setStatus("idle")}
        aria-label="Write to us"
        className="relative"
        style={{ height: u(600) }}
      >
        <input
          name="name"
          type="text"
          required
          autoComplete="name"
          aria-label="Full name"
          placeholder="Full name"
          className={fieldClass}
          style={field(8, 37)}
        />
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          aria-label="Email address"
          placeholder="Email address"
          className={fieldClass}
          style={field(66, 91)}
        />
        <input
          name="hotel"
          type="text"
          autoComplete="organization"
          aria-label="Hotel name and location"
          placeholder="Hotel name & location"
          className={fieldClass}
          style={field(124, 148)}
        />
        <div role="radiogroup" aria-labelledby={phaseLabelId}>
          <p
            id={phaseLabelId}
            className="font-helvetica-ui absolute inset-x-0 text-center tracking-[0.04em] text-[#9b9484]/80 uppercase"
            style={{ top: u(183), fontSize: u(12), lineHeight: u(14) }}
          >
            Current phase
          </p>
          {PHONE_PHASES.map((value, i) => {
            const checked = phase === value;
            return (
              <label
                key={value}
                className="absolute flex cursor-pointer items-center whitespace-nowrap"
                style={{ left: u(104), top: u(221 + i * 29), height: u(16), gap: u(9) }}
              >
                <input
                  type="radio"
                  name="phase"
                  value={value}
                  checked={checked}
                  onChange={() => setPhase(value)}
                  className="peer sr-only"
                />
                <span
                  aria-hidden
                  className="shrink-0 rounded-full text-[#8f8275] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#8f8275]"
                  style={{ width: u(16), height: u(16) }}
                >
                  <svg viewBox="0 0 23 23" className="block h-full w-full" focusable="false">
                    {checked ? (
                      <circle cx="11.5" cy="11.5" r="11.5" fill="currentColor" />
                    ) : (
                      <ellipse
                        cx="11.5"
                        cy="11.5"
                        rx="10.7"
                        ry="10.2"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                      />
                    )}
                  </svg>
                </span>
                <span
                  className="font-helvetica-ui tracking-[0.04em] text-[#9b9484]/80 uppercase"
                  style={{ fontSize: u(12) }}
                >
                  {value}
                </span>
              </label>
            );
          })}
        </div>
        <textarea
          name="message"
          rows={1}
          aria-label="Your message"
          placeholder="Please write a message"
          className={fieldClass.replace("overflow-hidden", "overflow-y-auto")}
          style={field(360, 384)}
        />
        <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label>
            Company
            <input type="text" name="company" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <button
          type="submit"
          disabled={!ready || status === "sending"}
          className="font-helvetica-ui absolute cursor-pointer rounded-full border-0 bg-[#957d54] p-0 text-center tracking-[0.02em] text-[#fdfbf4] uppercase transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-70"
          style={{ left: u(132), top: u(435), width: u(125), height: u(28), fontSize: u(12) }}
        >
          {status === "sending" ? "Sending…" : "Submit"}
        </button>
        <p
          role="status"
          aria-live="polite"
          className="font-helvetica-ui absolute text-center text-[#7d7062] empty:hidden"
          style={{ left: u(60), top: u(470), width: u(270), fontSize: u(11), lineHeight: u(14) }}
        >
          {status === "sent"
            ? "Thank you, your enquiry has been sent. We'll be in touch soon."
            : null}
          {status === "error" ? (
            <>
              Something went wrong. Please write to us at{" "}
              <a className="underline" href={`mailto:${email}`}>
                {email}
              </a>
              .
            </>
          ) : null}
        </p>
        <p
          className="font-helvetica-ui absolute inset-x-0 text-center tracking-[0.02em] uppercase"
          style={{ top: u(497), fontSize: u(13.3), lineHeight: u(16) }}
        >
          <span className="block text-[#9b9484]">or write to us on</span>
          <a href={`mailto:${email}`} className="block text-[#836b43] normal-case hover:underline">
            {email}
          </a>
        </p>
      </form>
    );
  }
  return (
    <form
      onSubmit={onSubmit}
      // Typing again clears an old confirmation or error.
      onInput={() => status !== "idle" && status !== "sending" && setStatus("idle")}
      aria-label="Write to us"
      className="mx-auto flex w-full max-w-md flex-col gap-6 xl:block xl:max-w-none"
    >
      <input
        name="name"
        type="text"
        required
        autoComplete="name"
        aria-label="Full name"
        placeholder="Full name"
        className="font-helvetica-ui box-border block w-full border-0 border-b-2 border-solid border-[#c2b7a2] bg-transparent py-2 text-center text-[0.875rem] leading-[1.5] tracking-[0.04em] text-[#8b7f73] uppercase outline-none placeholder:text-[#9b9484]/80 focus:border-[#8b7f73] xl:absolute xl:top-(--y) xl:left-(--x) xl:m-0 xl:h-[calc(41*var(--u))] xl:w-(--w) xl:border-b-[length:calc(4*var(--u))] xl:pt-0 xl:pb-[calc(10*var(--u))] xl:text-[length:calc(22*var(--u))] xl:leading-[calc(27*var(--u))]"
        style={at(146, 7690, 647)}
      />
      <input
        name="email"
        type="email"
        required
        autoComplete="email"
        aria-label="Email address"
        placeholder="Email address"
        className="font-helvetica-ui box-border block w-full border-0 border-b-2 border-solid border-[#c2b7a2] bg-transparent py-2 text-center text-[0.875rem] leading-[1.5] tracking-[0.04em] text-[#8b7f73] uppercase outline-none placeholder:text-[#9b9484]/80 focus:border-[#8b7f73] xl:absolute xl:top-(--y) xl:left-(--x) xl:m-0 xl:h-[calc(41*var(--u))] xl:w-(--w) xl:border-b-[length:calc(4*var(--u))] xl:pt-0 xl:pb-[calc(10*var(--u))] xl:text-[length:calc(22*var(--u))] xl:leading-[calc(27*var(--u))]"
        style={at(146, 7786, 647)}
      />
      <input
        name="hotel"
        type="text"
        autoComplete="organization"
        aria-label="Hotel name and location"
        placeholder="Hotel name & location"
        className="font-helvetica-ui box-border block w-full border-0 border-b-2 border-solid border-[#c2b7a2] bg-transparent py-2 text-center text-[0.875rem] leading-[1.5] tracking-[0.04em] text-[#8b7f73] uppercase outline-none placeholder:text-[#9b9484]/80 focus:border-[#8b7f73] xl:absolute xl:top-(--y) xl:left-(--x) xl:m-0 xl:h-[calc(41*var(--u))] xl:w-(--w) xl:border-b-[length:calc(4*var(--u))] xl:pt-0 xl:pb-[calc(10*var(--u))] xl:text-[length:calc(22*var(--u))] xl:leading-[calc(27*var(--u))]"
        style={at(146, 7882, 647)}
      />

      <PhaseSelect
        key={status === "sent" ? "sent" : "form"}
        value={phase}
        onChange={setPhase}
        className="font-helvetica-ui box-border block w-full cursor-pointer border-0 border-b-2 border-solid border-[#c2b7a2] bg-transparent py-2 text-center text-[0.875rem] leading-[1.5] tracking-[0.04em] text-[#8b7f73] uppercase outline-none [text-align-last:center] focus:border-[#8b7f73] xl:absolute xl:top-(--y) xl:left-(--x) xl:m-0 xl:h-[calc(41*var(--u))] xl:w-(--w) xl:border-b-[length:calc(4*var(--u))] xl:pt-0 xl:pb-[calc(10*var(--u))] xl:text-[length:calc(22*var(--u))] xl:leading-[calc(27*var(--u))]"
        style={at(146, 7978, 647)}
      />

      <textarea
        name="message"
        rows={1}
        aria-label="Your message"
        placeholder="Please write a message"
        className="font-helvetica-ui box-border block [field-sizing:content] w-full resize-none overflow-hidden border-0 border-b-2 border-solid border-[#c2b7a2] bg-transparent py-2 text-center text-[0.875rem] leading-[1.5] tracking-[0.04em] text-[#8b7f73] uppercase outline-none placeholder:text-[#9b9484]/80 focus:border-[#8b7f73] xl:absolute xl:top-(--y) xl:left-(--x) xl:m-0 xl:min-h-[calc(41*var(--u))] xl:w-(--w) xl:border-b-[length:calc(4*var(--u))] xl:pt-0 xl:pb-[calc(10*var(--u))] xl:text-[length:calc(22*var(--u))] xl:leading-[calc(27*var(--u))]"
        style={at(146, 8074, 647)}
      />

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
        className="font-helvetica-ui mt-4 cursor-pointer self-center rounded-full border-0 bg-[#836b43] px-12 py-3 text-center text-[0.875rem] tracking-[0.02em] text-[#fdfbf4] uppercase transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-70 xl:absolute xl:top-(--y) xl:left-(--x) xl:m-0 xl:h-[calc(55*var(--u))] xl:w-(--w) xl:p-0 xl:text-[length:calc(22*var(--u))]"
        style={at(345, 8179, 249)}
      >
        {status === "sending" ? "Sending…" : "Submit"}
      </button>

      {/* Between the button (ends y8234) and "or write to us at" (y8299). */}
      <p
        role="status"
        aria-live="polite"
        className="font-helvetica-ui mt-4 text-center text-[0.875rem] leading-[1.5] text-[#7d7062] empty:hidden xl:absolute xl:top-(--y) xl:left-(--x) xl:m-0 xl:w-(--w) xl:text-[length:calc(20*var(--u))] xl:leading-[calc(28*var(--u))]"
        style={at(75, 8249, 789)}
      >
        {status === "sent"
          ? "Thank you, your enquiry has been sent. We'll be in touch soon."
          : null}
        {status === "error" ? (
          <>
            Something went wrong. Please write to us at{" "}
            <a className="underline" href={`mailto:${email}`}>
              {email}
            </a>
            .
          </>
        ) : null}
      </p>

      <p
        className="font-helvetica-ui mt-4 text-center text-[0.875rem] leading-[1.7] tracking-[0.04em] uppercase xl:absolute xl:top-(--y) xl:left-(--x) xl:m-0 xl:w-(--w) xl:text-[length:calc(22*var(--u))] xl:leading-[calc(29*var(--u))] xl:whitespace-nowrap"
        style={at(75, 8299, 789)}
      >
        <span className="block text-[#9b9484]">or write to us at</span>
        <a href={`mailto:${email}`} className="block text-[#836b43] normal-case hover:underline">
          {email}
        </a>
      </p>
    </form>
  );
}

/** The drop-down entry that swaps the select for a text box. */
const OTHER_PHASE = "Other (if any)";

/**
 * "Current phase" drop-down. Grey while nothing is chosen, like the other
 * placeholders. Choosing "Other" turns it into a text box (final review); leaving
 * that box empty brings the drop-down back.
 */
function PhaseSelect({
  value,
  onChange,
  className,
  style,
}: {
  value: string;
  onChange: (value: string) => void;
  className: string;
  style: CSSProperties;
}) {
  const [typing, setTyping] = useState(false);

  if (typing) {
    return (
      <input
        name="phase"
        type="text"
        autoFocus
        aria-label="Current phase"
        placeholder="Please tell us your current phase"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={() => {
          if (!value.trim()) {
            onChange("");
            setTyping(false);
          }
        }}
        className={cn(className, "cursor-text placeholder:text-[#9b9484]/80")}
        style={style}
      />
    );
  }
  return (
    <select
      name="phase"
      aria-label="Current phase"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={className}
      style={{
        ...style,
        textAlignLast: "center",
        // The design's own chevron (31 x 16 at the field's right edge), not the browser's.
        appearance: "none",
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 31 16' fill='none' stroke='%239b9484' stroke-width='2'%3E%3Cpath d='M1 1l14.5 14L30 1'/%3E%3C/svg%3E")`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "right 5% top 35%",
        backgroundSize: "4.8% auto",
        ...(value ? null : { color: "rgb(155 148 132 / 0.8)" }),
      }}
      className={cn(className, "[text-align-last:center]", !value && "text-[#9b9484]/80")}
      style={style}
    >
      <option value="">Current phase</option>
      <option value="Under Construction" className="text-[#8b7f73]">
        Under Construction
      </option>
      <option value="New Launch" className="text-[#8b7f73]">
        New Launch
      </option>
      <option value="Hotel Re-brand" className="text-[#8b7f73]">
        Hotel Re-brand
      </option>
      <option value={OTHER_PHASE} className="text-[#8b7f73]">
        Other (if any)
      </option>
    </select>
  );
}
