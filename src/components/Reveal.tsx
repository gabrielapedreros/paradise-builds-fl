import type { ElementType, ReactNode, CSSProperties } from "react";
import { useReveal } from "@/hooks/useReveal";

type RevealProps = {
  as?: ElementType;
  delay?: number;
  className?: string;
  children: ReactNode;
  style?: CSSProperties;
  from?: "bottom" | "right" | "left" | "blur";
};

/** Wrap children so they fade/slide/blur in the first time they enter the viewport. */
export function Reveal({ as: Tag = "div", delay = 0, className = "", children, style, from = "bottom" }: RevealProps) {
  const { ref, inView } = useReveal<HTMLElement>();

  const hidden =
    from === "right"
      ? "opacity-0 translate-x-8"
      : from === "left"
      ? "opacity-0 -translate-x-8"
      : from === "blur"
      ? "opacity-0 blur-md scale-[0.98]"
      : "opacity-0 translate-y-5";

  const visible =
    from === "right" || from === "left"
      ? "opacity-100 translate-x-0"
      : from === "blur"
      ? "opacity-100 blur-0 scale-100"
      : "opacity-100 translate-y-0";

  return (
    <Tag
      ref={ref as never}
      data-reveal-root=""
      className={`${className} transition-all duration-700 ease-out will-change-transform ${
        inView ? visible : hidden
      }`}
      style={{ transitionDelay: `${delay}ms`, ...style }}
    >
      {children}
    </Tag>
  );
}
