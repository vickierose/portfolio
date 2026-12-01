import NextLink from "next/link";
import type { ComponentProps } from "react";

const variants = {
  navigation: "text-sm leading-5 hover:text-accent",
  social: "text-sm leading-5 hover:text-accent",
  cta: "inline-flex w-fit items-center gap-1 text-base leading-6 md:text-xl md:leading-7 underline decoration-border underline-offset-4 hover:text-accent hover:decoration-accent",
  hero: "inline-flex w-fit items-center gap-1 text-xl sm:text-2xl xl:text-3xl text-accent underline decoration-1 underline-offset-4 hover:decoration-2",
};

type LinkProps = ComponentProps<typeof NextLink> & {
  variant?: keyof typeof variants;
  arrow?: boolean;
  compact?: boolean;
};

export default function Link({
  variant = "navigation",
  arrow = variant !== "navigation",
  compact = false,
  className = "",
  children,
  ...props
}: LinkProps) {
  return (
    <NextLink
      className={`font-sans font-normal whitespace-nowrap ${variants[variant]} ${compact ? "text-lg" : ""} ${className}`}
      {...props}
    >
      {children}
      {/* {arrow && <span aria-hidden="true">{"\u2197"}</span>} */}
    </NextLink>
  );
}
