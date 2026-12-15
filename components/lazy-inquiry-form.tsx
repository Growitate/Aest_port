"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

const InquiryForm = dynamic(() => import("@/components/inquiry-form"), {
  ssr: false,
  loading: () => <InquiryFormPlaceholder />,
});

function InquiryFormPlaceholder({
  recipientName = "Elias Monroe",
}: {
  recipientName?: string;
}) {
  return (
    <div
      aria-hidden="true"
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
      <div className="flex flex-col gap-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#171412]">
              Name <span className="font-normal text-[#77716e]">(Optional)</span>
            </span>
            <div className="h-[50px] rounded-[12px] border border-[#171412]/18 bg-[#f6f4f0]" />
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#171412]">
              Email <span className="text-[#ff4829]">*</span>
            </span>
            <div className="h-[50px] rounded-[12px] border border-[#171412]/18 bg-[#f6f4f0]" />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#171412]">
            Your Inquiry <span className="text-[#ff4829]">*</span>
          </span>
          <div className="h-[198px] rounded-[12px] border border-[#171412]/18 bg-[#f6f4f0]" />
        </div>
        <div className="flex items-center justify-between pt-1">
          <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#77716e]">
            Usually replies within 1–2 days
          </p>
          <div className="h-[48px] w-[196px] rounded-full bg-[#171412]/15" />
        </div>
      </div>
    </div>
  );
}

interface LazyInquiryFormProps {
  recipientName?: string;
  recipientEmail?: string;
}

/**
 * Defers loading the 3 FluidTyping WebGL canvases + ChromaticButton submit CTA
 * until the Contact section approaches the viewport or the user navigates to #contact.
 */
export function LazyInquiryForm({
  recipientName = "Elias Monroe",
  recipientEmail = "hello@eliasmonroe.com",
}: LazyInquiryFormProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    if (shouldLoad) return;

    const activate = () => setShouldLoad(true);

    const onHashChange = () => {
      if (window.location.hash === "#contact") activate();
    };
    window.addEventListener("hashchange", onHashChange);

    const el = hostRef.current;
    if (!el) {
      return () => window.removeEventListener("hashchange", onHashChange);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          activate();
          observer.disconnect();
        }
      },
      { rootMargin: "500px 0px" }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [shouldLoad]);

  return (
    <div ref={hostRef}>
      {shouldLoad ? (
        <InquiryForm
          recipientName={recipientName}
          recipientEmail={recipientEmail}
        />
      ) : (
        <InquiryFormPlaceholder recipientName={recipientName} />
      )}
    </div>
  );
}

export default LazyInquiryForm;
