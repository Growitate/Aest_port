"use client";

import type { ReactNode, RefObject } from "react";
import { ArrowUpRightIcon } from "lucide-react";
import { SoapBubbleButton, SoapBubbleMaterial } from "@/components/soap-bubble";

interface ProjectsBubbleMaterialProps {
  backdropRef: RefObject<HTMLElement | null>;
  children: ReactNode;
}

export function ProjectsBubbleMaterial({
  backdropRef,
  children,
}: ProjectsBubbleMaterialProps) {
  return (
    <SoapBubbleMaterial
      backdrop={backdropRef}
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
  );
}

interface LiveProjectInquireButtonProps {
  projectTitle: string;
  onClick: () => void;
}

export function LiveProjectInquireButton({
  projectTitle,
  onClick,
}: LiveProjectInquireButtonProps) {
  return (
    <SoapBubbleButton
      aria-label={`Inquire about ${projectTitle}`}
      className="text-[12px] tracking-[0.12em] uppercase text-[#171412]"
      onClick={onClick}
    >
      <span>Inquire</span>
      <ArrowUpRightIcon aria-hidden className="size-3.5 text-[#ff4829]" strokeWidth={2.2} />
    </SoapBubbleButton>
  );
}
