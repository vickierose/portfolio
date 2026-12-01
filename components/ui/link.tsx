import NextLink from "next/link";
import type { ComponentProps } from "react";

const variants = {
  navigation: "text-sm leading-5 hover:text-accent",
  social: "text-sm leading-5 hover:text-accent",
  cta: "w-fit text-base leading-6 lg:text-xl lg:leading-7 underline decoration-border underline-offset-4 hover:text-accent hover:decoration-accent",
  hero: "w-fit text-xl ml-1 sm:text-2xl xl:text-3xl text-accent underline decoration-1 underline-offset-4 hover:decoration-2",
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
      className={`inline-flex items-center gap-1 font-sans whitespace-nowrap ${variants[variant]} ${compact ? "text-lg" : ""} ${className}`}
      {...props}
    >
      {children}
      {arrow && (
        <span
          className="size-[1em] shrink-0 bg-current mask-[url(/arrow_outward.svg)] mask-contain mask-center mask-no-repeat"
          aria-hidden="true"
        />
      )}
    </NextLink>
  );
}
