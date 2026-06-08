import type { ElementType, ReactNode, CSSProperties } from "react";

type RevealProps = {
  as?: ElementType;
  delay?: number;
  className?: string;
  children: ReactNode;
  style?: CSSProperties;
  from?: "bottom" | "right" | "left" | "blur";
};

/**
 * Marker wrapper. The actual scroll-reveal animation is applied globally by
 * <AutoReveal>, which picks this element up via [data-reveal-root].
 * `from` and `delay` are forwarded as data attributes so AutoReveal can read them.
 */
export function Reveal({
  as: Tag = "div",
  delay = 0,
  className = "",
  children,
  style,
  from = "bottom",
}: RevealProps) {
  return (
    <Tag
      data-reveal-root=""
      data-reveal-from={from}
      data-reveal-delay={delay}
      className={className}
      style={style}
    >
      {children}
    </Tag>
  );
}
