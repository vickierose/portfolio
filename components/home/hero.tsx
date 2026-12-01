import Image from "next/image";
import Link from "@/components/ui/link";
import illustration from "@/public/illustration2.png";

export default function Hero() {
  return (
    <section
      className="relative isolate grid py-6 sm:py-10 md:grid-cols-12 md:gap-0 md:py-12 lg:py-12 xl:py-16"
      aria-labelledby="intro-title"
    >
      <div className="relative z-10 min-w-0 md:col-span-7 md:col-start-1 md:row-start-1">
        <p className="mb-2 font-mono text-xs leading-5 uppercase sm:text-sm xl:text-base">
          Frontend engineer / creative mind
        </p>
        <h1
          id="intro-title"
          className="mb-2 font-serif text-5xl leading-none font-bold sm:mb-3 sm:text-6xl lg:text-7xl xl:text-8xl"
        >
          Viktoriia
          <br />
          Chernyshuk
        </h1>
        <p className="mb-3 ml-1 text-base leading-6 sm:mb-4 sm:text-xl sm:leading-7 lg:text-2xl lg:leading-8">
          Head for complexity.
          <br />
          Eye for detail.
        </p>
        <Link variant="hero" href="/about">
          About me
        </Link>
      </div>
      <Image
        className="pointer-events-none mx-auto h-auto w-full max-w-3xl self-start select-none sm:-mt-15 md:col-span-7 md:col-start-6 md:row-start-1 md:mt-12 md:max-w-none lg:col-span-8 lg:col-start-5 lg:row-start-1 lg:mt-20 lg:max-w-none xl:col-span-9 xl:col-start-4 xl:mt-10"
        src={illustration}
        alt="Blue-haired developer working on a laptop in a cozy armchair beside books, tea, and a candle"
        preload
        sizes="(min-width: 1440px) 984px, (min-width: 1280px) calc(75vw - 96px), (min-width: 1024px) calc(67vw - 86px), (min-width: 768px) calc(58vw - 37px), (min-width: 640px) calc(100vw - 64px), calc(100vw - 32px)"
      />
    </section>
  );
}
