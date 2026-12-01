import NextLink from "next/link";
import SocialLinks from "./social-links";

export default function Footer() {
  return (
    <footer className="flex flex-wrap items-center gap-5 border-t border-border py-4 md:gap-8">
      <NextLink
        className="font-serif font-bold text-3xl leading-9"
        href="/"
        aria-label="Viktoriia Chernyshuk home"
      >
        VC
      </NextLink>
      <div className="ml-auto">
        <SocialLinks />
      </div>
      <span className="text-sm leading-5">2026</span>
    </footer>
  );
}
