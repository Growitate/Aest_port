"use client";

import { useRef, useState } from "react";
import type { FocusEvent, FormEvent } from "react";
import { ArrowUpRightIcon, CheckIcon } from "lucide-react";
import { FluidTyping } from "@/components/fluid-typing";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_NAME_LENGTH = 120;
const MAX_MESSAGE_LENGTH = 2000;

type FieldName = "name" | "email" | "message";
type FieldErrors = Partial<Record<FieldName, string>>;

interface InquiryReceipt {
  id: string;
  email: string;
  message: string;
}

interface InquiryFormProps {
  recipientName?: string;
  recipientEmail?: string;
}

export function InquiryForm({
  recipientName = "Elias Monroe",
  recipientEmail = "hello@eliasmonroe.com",
}: InquiryFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<InquiryReceipt | null>(null);
  const fluidBoxRef = useRef<HTMLDivElement>(null);

  const focusInquiryInput = () => {
    if (submitting) return;
    const textbox = fluidBoxRef.current?.querySelector<HTMLElement>('[role="textbox"]');
    textbox?.focus();
  };

  const validateField = (field: FieldName, value: string): string | undefined => {
    const trimmed = value.trim();

    if (field === "name" && trimmed.length > MAX_NAME_LENGTH) {
      return `Please keep your name under ${MAX_NAME_LENGTH} characters.`;
    }

    if (field === "email") {
      if (!trimmed) {
        return `Please enter your email so ${recipientName} can reply.`;
      }
      if (!EMAIL_PATTERN.test(trimmed)) {
        return "Please enter a valid email address (for example, you@domain.com).";
      }
    }

    if (field === "message") {
      if (!trimmed) {
        return "Please type your inquiry before sending.";
      }
      if (trimmed.length > MAX_MESSAGE_LENGTH) {
        return `Please keep your inquiry under ${MAX_MESSAGE_LENGTH} characters.`;
      }
    }

    return undefined;
  };

  const handleBlur = (field: FieldName, value: string) => {
    const error = validateField(field, value);
    setFieldErrors((prev) => {
      if (!error && !prev[field]) return prev;
      return { ...prev, [field]: error };
    });
  };

  const handleFluidBlurCapture = (event: FocusEvent<HTMLDivElement>) => {
    if (event.currentTarget.contains(event.relatedTarget as Node | null)) return;
    handleBlur("message", message);
  };

  const clearFieldError = (field: FieldName) => {
    setSubmitError(null);
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    const nextErrors: FieldErrors = {
      name: validateField("name", name),
      email: validateField("email", email),
      message: validateField("message", message),
    };

    const hasErrors = Object.values(nextErrors).some(Boolean);
    if (hasErrors) {
      setFieldErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    setSubmitError(null);
    setFieldErrors({});

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });

      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; id?: string; error?: string; fieldErrors?: FieldErrors }
        | null;

      if (!response.ok || !data?.ok || !data.id) {
        if (data?.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setSubmitError(
          data?.error ??
            `Couldn't send your inquiry right now. Please try again or email ${recipientEmail} directly.`
        );
        return;
      }

      setReceipt({
        id: data.id,
        email: email.trim(),
        message: message.trim(),
      });
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      const offline = typeof navigator !== "undefined" && !navigator.onLine;
      setSubmitError(
        offline
          ? "You appear to be offline. Your message is still here — reconnect and try again."
          : `Couldn't reach the server right now. Your message is still here — try again or email ${recipientEmail} directly.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (receipt) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-[6px] border border-[#171412]/12 bg-[#fbf9f5] p-6 sm:p-8"
      >
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#171412]/10 pb-4">
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#171412]">
            <span className="inline-flex size-5 items-center justify-center rounded-full bg-[#ff4829] text-[#f6f4f0]">
              <CheckIcon aria-hidden className="size-3" strokeWidth={2.5} />
            </span>
            <span>Inquiry Received</span>
          </span>
          <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#77716e]">
            Ref · {receipt.id}
          </span>
        </div>

        <p className="text-[18px] leading-[1.3] font-medium text-[#171412]">
          Your note to {recipientName} is in.
        </p>
        <p className="mt-2 text-[14.5px] leading-[1.6] font-light text-[#77716e]">
          Replies will go to{" "}
          <span className="font-mono text-[13.5px] text-[#171412]">
            {receipt.email}
          </span>
          .
        </p>

        <blockquote className="mt-5 rounded-[4px] bg-[#efe9df] px-4 py-3.5 font-mono text-[13px] leading-[1.6] text-[#171412]">
          <p className="line-clamp-4 whitespace-pre-wrap">{receipt.message}</p>
        </blockquote>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setReceipt(null)}
            className="inline-flex items-center gap-2 rounded-full border border-[#171412]/35 px-5 py-2.5 text-[11.5px] font-semibold tracking-[0.12em] uppercase text-[#171412] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#ff4829]"
          >
            Send another inquiry
          </button>

          <a
            href={`mailto:${recipientEmail}`}
            className="font-mono text-[12px] text-[#5c5652] underline decoration-[#171412]/25 underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#ff4829]"
          >
            Or email {recipientEmail}
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      aria-label={`Send an inquiry to ${recipientName}`}
      className="rounded-[6px] border border-[#171412]/12 bg-[#fbf9f5] p-6 sm:p-8"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[#171412]/10 pb-4">
        <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#171412]">
          Write an Inquiry
        </p>
        <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#77716e]">
          Direct to {recipientName}
        </p>
      </div>

      {submitError && (
        <div
          role="alert"
          className="mb-5 rounded-[4px] border border-[#ff4829]/40 bg-[#ff4829]/8 px-4 py-3 text-[13.5px] leading-[1.5] text-[#171412]"
        >
          {submitError}
        </div>
      )}

      <div className="flex flex-col gap-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label
              htmlFor="inquiry-name"
              className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#171412]"
            >
              Name{" "}
              <span className="font-normal tracking-[0.08em] text-[#77716e]">
                (Optional)
              </span>
            </label>
            <input
              id="inquiry-name"
              name="name"
              type="text"
              autoComplete="name"
              maxLength={MAX_NAME_LENGTH}
              value={name}
              disabled={submitting}
              aria-invalid={Boolean(fieldErrors.name)}
              aria-describedby={fieldErrors.name ? "inquiry-name-error" : undefined}
              placeholder="Your name"
              onChange={(e) => {
                setName(e.target.value);
                clearFieldError("name");
              }}
              onBlur={(e) => handleBlur("name", e.target.value)}
              className="w-full rounded-[6px] border border-[#171412]/20 bg-[#f6f4f0] px-3.5 py-2.5 text-[14.5px] text-[#171412] placeholder:font-mono placeholder:text-[13px] placeholder:text-[#77716e]/80 focus-visible:border-[#ff4829] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff4829]/25 disabled:opacity-60 aria-[invalid=true]:border-[#ff4829]"
            />
            {fieldErrors.name && (
              <p id="inquiry-name-error" className="text-[12.5px] text-[#c9361c]">
                {fieldErrors.name}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="inquiry-email"
              className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#171412]"
            >
              Email <span aria-hidden className="text-[#ff4829]">*</span>
            </label>
            <input
              id="inquiry-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              disabled={submitting}
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={fieldErrors.email ? "inquiry-email-error" : undefined}
              placeholder="you@example.com"
              onChange={(e) => {
                setEmail(e.target.value);
                clearFieldError("email");
              }}
              onBlur={(e) => handleBlur("email", e.target.value)}
              className="w-full rounded-[6px] border border-[#171412]/20 bg-[#f6f4f0] px-3.5 py-2.5 text-[14.5px] text-[#171412] placeholder:font-mono placeholder:text-[13px] placeholder:text-[#77716e]/80 focus-visible:border-[#ff4829] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff4829]/25 disabled:opacity-60 aria-[invalid=true]:border-[#ff4829]"
            />
            {fieldErrors.email && (
              <p id="inquiry-email-error" className="text-[12.5px] text-[#c9361c]">
                {fieldErrors.email}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <span
              id="inquiry-message-label"
              onClick={focusInquiryInput}
              className="cursor-pointer text-[11px] font-semibold tracking-[0.18em] uppercase text-[#171412]"
            >
              Your Inquiry <span aria-hidden className="text-[#ff4829]">*</span>
            </span>
            {message.length > 1500 && (
              <span className="font-mono text-[11px] text-[#77716e]">
                {message.length} / {MAX_MESSAGE_LENGTH}
              </span>
            )}
          </div>

          <div
            ref={fluidBoxRef}
            onClick={(event) => {
              if (event.target instanceof Element && event.target.closest('[role="textbox"]')) return;
              focusInquiryInput();
            }}
            onBlurCapture={handleFluidBlurCapture}
            data-invalid={Boolean(fieldErrors.message) || undefined}
            className="overflow-hidden rounded-[12px] border border-[#171412]/18 bg-[#f6f4f0] focus-within:border-[#ff4829] focus-within:ring-2 focus-within:ring-[#ff4829]/25 data-[invalid=true]:border-[#ff4829]"
          >
            <FluidTyping
              typingMode="manual"
              value={message}
              onValueChange={(next) => {
                setMessage(next);
                clearFieldError("message");
              }}
              placeholder="Type your inquiry, project details, or question here..."
              inputLabel="Your Inquiry"
              palette="solar"
              theme="light"
              backgroundColor="#f6f4f0"
              blueColor="#f5a484"
              lavenderColor="#ead1c0"
              highlightColor="#fffdf9"
              height={196}
              borderRadius={11}
              paused={submitting}
              naturalRhythm
              interactive
              className={`ea-fluid-inquiry ${submitting ? "pointer-events-none opacity-65" : ""}`}
              aria-label="Your Inquiry"
            />
          </div>

          {fieldErrors.message && (
            <p id="inquiry-message-error" className="text-[12.5px] text-[#c9361c]">
              {fieldErrors.message}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
          <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#77716e]">
            Usually replies within 1–2 days
          </p>

          <button
            type="submit"
            disabled={submitting}
            aria-busy={submitting}
            className="inline-flex items-center gap-2.5 rounded-full bg-[#171412] px-6 py-3 text-[12px] font-semibold tracking-[0.12em] uppercase text-[#f6f4f0] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#ff4829] disabled:opacity-50"
          >
            <span>{submitting ? "Sending..." : "Send Inquiry"}</span>
            <span
              aria-hidden
              className="inline-flex size-5 items-center justify-center rounded-full bg-[#ff4829] text-[#f6f4f0]"
            >
              <ArrowUpRightIcon className="size-3.5" strokeWidth={2.25} />
            </span>
          </button>
        </div>
      </div>
    </form>
  );
}

export default InquiryForm;
