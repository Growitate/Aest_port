"use client";

import { useRef } from "react";
import type { ReactNode } from "react";
import { ArrowUpRightIcon } from "lucide-react";
import { SoapBubbleButton, SoapBubbleMaterial } from "@/components/soap-bubble";

interface ProjectsBubbleSectionProps {
  children: ReactNode;
}

/**
 * Light-glass SoapBubbleMaterial provider scoped to the Selected Projects section,
 * preserving the approved Light glass defaults and configured lighting/reflection values.
 */
export function ProjectsBubbleSection({ children }: ProjectsBubbleSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      id="projects"
      data-theme="light"
      aria-labelledby="projects-heading"
      className="scroll-mt-6 border-t border-[#171412]/12 bg-[#f6f4f0] py-20 sm:py-24 lg:py-28"
    >
      <SoapBubbleMaterial
        backdrop={sectionRef}
        glass={0.95}
        iridescence={0.5}
        filmScale={4.85}
        oilOpacity={1}
        oilCoverage={0.73}
        oilEdge={18}
        oilEdgeFade={2.33}
        clearCenter={0.57}
        thickness={480}
        drainage={0.35}
        swirl={0.5}
        reflectivity={1.3}
        refraction={0.15}
        dispersion={1}
        bevel={14}
        windowLength={1.3}
        windowMargin={0.85}
        windowBend={0.75}
        windowSize={0.75}
        windowWidth={0.8}
        windowGradient={0.96}
        windowHead={0.7}
        windowTail={0.6}
        glintSize={1.65}
        glintIntensity={0}
        glintDistance={-0.45}
        glintHeight={0.65}
        windowIntensity={0.85}
        windowTwin={false}
        bottomShadeColor="#ffffff"
      >
        {children}
      </SoapBubbleMaterial>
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

  return (
    <SoapBubbleButton
      aria-label={`Inquire about ${projectTitle}`}
      className="text-[12px] tracking-[0.12em] uppercase text-[#171412]"
      onClick={handleClick}
    >
      <span>Inquire</span>
      <ArrowUpRightIcon aria-hidden className="size-3.5 text-[#ff4829]" strokeWidth={2.2} />
    </SoapBubbleButton>
  );
}
