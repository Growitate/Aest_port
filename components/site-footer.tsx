import Image from "next/image";
import { ArrowUpIcon, ArrowUpRightIcon } from "lucide-react";
import { LineShadowText } from "@/components/ui/line-shadow-text";

const NAV_LINKS = [
  { label: "Home", href: "#top" },
  { label: "My Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const SELECTED_WORK = [
  { index: "01", label: "Monograph Journal", href: "#projects" },
  { index: "02", label: "Quiet Desk OS", href: "#projects" },
  { index: "03", label: "Fieldnotes Archive", href: "#projects" },
  { index: "04", label: "Cadence Calendar", href: "#projects" },
];

const ELSEWHERE_LINKS = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "Substack", href: "https://substack.com" },
  { label: "Goodreads", href: "https://goodreads.com" },
  { label: "X", href: "https://x.com" },
];

export function SiteFooter() {
  return (
    <footer className="relative isolate overflow-hidden bg-[#171412] text-[#f6f4f0] font-sans">
      {/* Full-bleed ambient video background with reduced-motion static poster fallback */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <video
          className="h-full w-full object-cover object-center motion-reduce:hidden"
          src="/grass-video-1280x720.mp4"
          poster="/footer-grass-poster.webp"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          tabIndex={-1}
          disablePictureInPicture
          disableRemotePlayback
        />
        <Image
          src="/footer-grass-poster.webp"
          alt=""
          fill
          sizes="100vw"
          className="hidden object-cover object-center motion-reduce:block"
        />
        {/* Tonal charcoal ink scrim preserving video warmth while keeping every text line crisp */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#171412]/80 via-[#171412]/50 to-[#171412]/88" />
      </div>

      {/* Top editorial masthead + 3-column directory */}
      <div className="ea-section-wrap relative z-10 py-20 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-12 lg:gap-x-12">
          {/* Left manifesto */}
          <div className="lg:col-span-5">
            <p className="mb-5 flex items-center gap-[0.65em] text-[11px] font-medium tracking-[0.2em] uppercase text-[#e4ded8]">
              <span className="font-mono text-[#c9c2bc]">Colophon</span>
              <span aria-hidden className="text-[#ff4829]">
                /
              </span>
              <span>Portfolio Edition</span>
            </p>

            <h2 className="max-w-[440px] text-[28px] leading-[1.14] font-medium tracking-[-0.02em] text-[#f6f4f0] sm:text-[34px]">
              Designed with print discipline, built for quiet longevity.
            </h2>

            <hr className="my-6 h-[2px] w-[52px] border-0 bg-[#ff4829]" />

            <p className="max-w-[410px] text-[15px] leading-[1.65] font-light text-[#e4ded8]">
              Independent editorial design, frontend craft, and essays on
              deliberate work — open to select commissions, collaborations,
              and conversations.
            </p>
          </div>

          {/* Right 3-column directory */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-3 lg:col-span-7 lg:pl-6">
            <div>
              <p className="mb-5 flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#c9c2bc]">
                <span className="font-mono text-[#ff4829]">01</span>
                <span>Navigation</span>
              </p>
              <ul className="flex flex-col gap-3 text-[15px] font-light text-[#f6f4f0]">
                {NAV_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="inline-flex items-center py-0.5 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#ff4829]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-5 flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#c9c2bc]">
                <span className="font-mono text-[#ff4829]">02</span>
                <span>Selected Work</span>
              </p>
              <ul className="flex flex-col gap-3 text-[15px] font-light text-[#f6f4f0]">
                {SELECTED_WORK.map((item) => (
                  <li key={item.index}>
                    <a
                      href={item.href}
                      className="inline-flex items-baseline gap-2.5 py-0.5 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#ff4829]"
                    >
                      <span className="font-mono text-[11px] text-[#c9c2bc]">
                        {item.index}
                      </span>
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="mb-5 flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#c9c2bc]">
                <span className="font-mono text-[#ff4829]">03</span>
                <span>Elsewhere</span>
              </p>
              <ul className="flex flex-col gap-3 text-[15px] font-light text-[#f6f4f0]">
                {ELSEWHERE_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 py-0.5 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#ff4829]"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRightIcon
                        aria-hidden
                        className="size-3.5 text-[#ff4829]"
                        strokeWidth={2}
                      />
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 py-0.5 font-mono text-[12.5px] uppercase tracking-[0.12em] text-[#f6f4f0] underline decoration-[#ff4829] underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#ff4829]"
                  >
                    <span>Send Inquiry</span>
                    <ArrowUpRightIcon
                      aria-hidden
                      className="size-3.5 text-[#ff4829]"
                      strokeWidth={2}
                    />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Monumental display signature letting the warm video breathe behind the letters */}
      <div className="relative z-10 border-t border-[#f6f4f0]/18">
        <div className="ea-section-wrap py-12 sm:py-16 lg:py-20">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <p
              aria-hidden="true"
              className="font-heading flex flex-col gap-y-2 text-[clamp(52px,14vw,148px)] leading-[0.9] font-black tracking-[-0.03em] uppercase sm:flex-row sm:gap-[0.18em] sm:text-[clamp(48px,9.2vw,146px)]"
            >
              <span className="text-[#ff4829]">ELIAS</span>
              <LineShadowText className="text-[#f6f4f0]" shadowColor="#f6f4f0">
                MONROE
              </LineShadowText>
            </p>
            <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#e4ded8] sm:pb-2">
              Edition 2026
            </p>
          </div>
        </div>
      </div>

      {/* Bottom credits & colophon bar */}
      <div className="relative z-10 border-t border-[#f6f4f0]/18">
        <div className="ea-section-wrap grid grid-cols-1 gap-4 py-6 font-mono text-[11px] tracking-[0.16em] uppercase text-[#c9c2bc] sm:grid-cols-3 sm:items-center">
          <p className="sm:justify-self-start">© 2026 Elias Monroe — Portfolio</p>

          <p className="normal-case tracking-[0.06em] sm:justify-self-center">
            Built by{" "}
            <a
              href="https://growitate.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold tracking-[0.16em] uppercase text-[#f6f4f0] underline decoration-[#f6f4f0]/40 underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#ff4829]"
            >
              GROWITATE
            </a>
          </p>

          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-[#f6f4f0] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#ff4829] sm:justify-self-end"
          >
            <span>Back to top</span>
            <ArrowUpIcon aria-hidden className="size-3.5 text-[#ff4829]" strokeWidth={2} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default SiteFooter;
