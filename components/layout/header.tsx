import NextLink from "next/link";
import Navigation from "./navigation";
import SocialLinks from "./social-links";

export default function Header() {
  return (
    <header className="flex h-16 items-center justify-between gap-7 border-b border-border">
      <NextLink
        className="font-serif font-bold text-3xl leading-9"
        href="/"
        aria-label="Viktoriia Chernyshuk home"
      >
        VC
      </NextLink>
      <Navigation />
      <div className="hidden md:block">
        <SocialLinks />
      </div>
    </header>
  );
}
