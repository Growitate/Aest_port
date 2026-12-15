"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import dynamic from "next/dynamic";
import { ArrowUpRightIcon } from "lucide-react";

const ProjectsBubbleMaterial = dynamic(
  () =>
    import("@/components/projects-bubble-runtime").then(
      (mod) => mod.ProjectsBubbleMaterial
    ),
  { ssr: false }
);

const LiveProjectInquireButton = dynamic(
  () =>
    import("@/components/projects-bubble-runtime").then(
      (mod) => mod.LiveProjectInquireButton
    ),
  { ssr: false }
);

const BubbleActiveContext = createContext(false);

interface ProjectsBubbleSectionProps {
  children: ReactNode;
}

/**
 * Defers loading the heavy WebGL SoapBubble + html-to-image bundle until the
 * Selected Projects section approaches the viewport, keeping initial paint fast.
 */
export function ProjectsBubbleSection({ children }: ProjectsBubbleSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || active) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { rootMargin: "450px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [active]);

  return (
    <section
      ref={sectionRef}
      id="projects"
      data-theme="light"
      aria-labelledby="projects-heading"
      className="scroll-mt-6 border-t border-[#171412]/12 bg-[#f6f4f0] py-20 sm:py-24 lg:py-28"
    >
      <BubbleActiveContext.Provider value={active}>
        {active ? (
          <ProjectsBubbleMaterial backdropRef={sectionRef}>
            {children}
          </ProjectsBubbleMaterial>
        ) : (
          children
        )}
      </BubbleActiveContext.Provider>
    </section>
  );
}

interface ProjectInquireButtonProps {
  href: string;
  projectTitle: string;
}

export function ProjectInquireButton({
  href,
  projectTitle,
}: ProjectInquireButtonProps) {
  const active = useContext(BubbleActiveContext);

  const handleClick = () => {
    if (href.startsWith("#")) {
      const target = document.getElementById(href.slice(1));
      if (target) {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
        window.history.pushState(null, "", href);
        return;
      }
    }
    window.location.assign(href);
  };

  if (active) {
    return (
      <LiveProjectInquireButton
        projectTitle={projectTitle}
        onClick={handleClick}
      />
    );
  }

  return (
    <button
      type="button"
      aria-label={`Inquire about ${projectTitle}`}
      onClick={handleClick}
      className="inline-flex min-h-[33px] items-center justify-center gap-1.5 rounded-full border border-[#171412]/12 bg-[#ffffff]/55 px-[15px] text-[12px] font-semibold tracking-[0.12em] uppercase text-[#171412] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#ff4829]"
    >
      <span>Inquire</span>
      <ArrowUpRightIcon aria-hidden className="size-3.5 text-[#ff4829]" strokeWidth={2.2} />
    </button>
  );
}
