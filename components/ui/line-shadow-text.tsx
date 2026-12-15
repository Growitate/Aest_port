import type { CSSProperties, HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type LineShadowTag =
  | "span"
  | "div"
  | "p"
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "h6"
  | "a"
  | "label"
  | "strong"
  | "em";

export interface LineShadowTextProps extends HTMLAttributes<HTMLElement> {
  shadowColor?: string;
  as?: LineShadowTag;
}

export function LineShadowText({
  children,
  shadowColor = "black",
  className,
  as = "span",
  style,
  ...props
}: LineShadowTextProps) {
  const Component = as;
  const content = typeof children === "string" ? children : null;

  if (!content) {
    throw new Error("LineShadowText only accepts string content");
  }

  return (
    <Component
      style={{ "--shadow-color": shadowColor, ...style } as CSSProperties}
      className={cn(
        "relative z-0 inline-flex",
        "after:absolute after:left-[0.04em] after:top-[0.04em] after:content-[attr(data-text)]",
        "after:bg-[linear-gradient(45deg,transparent_45%,var(--shadow-color)_45%,var(--shadow-color)_55%,transparent_0)]",
        "after:-z-10 after:bg-[length:0.06em_0.06em] after:bg-clip-text after:text-transparent",
        "after:animate-line-shadow motion-reduce:after:animate-none",
        className,
      )}
      data-text={content}
      {...props}
    >
      {content}
    </Component>
  );
}
