import Image from "next/image";
import illustration from "@/public/illustration-about.png";

export default function AboutHero() {
  return (
    <section
      aria-labelledby="about-title"
      className="relative isolate grid gap-8 py-6 sm:py-10 md:grid-cols-2 md:py-12 xl:py-16"
    >
      <div className="relative z-10 min-w-0">
        <p className="mb-2 font-mono text-xs leading-5 uppercase sm:text-sm xl:text-base">
          About / A little context
        </p>
        <h1
          id="about-title"
          className="mb-4 font-serif text-4xl leading-none font-bold sm:text-5xl lg:text-6xl xl:text-7xl"
        >
          Frontend engineer.
          <br />
          Creative mind.
        </h1>
        <div className="space-y-4 text-base leading-6 sm:text-xl sm:leading-7 lg:text-2xl lg:leading-8">
          <p className="font-medium">
            I&apos;m Viktoriia, a frontend engineer with 8 years of experience,
            based in Krak&oacute;w.
          </p>
          <p>
            I enjoy complex interfaces, visual details, and the space where
            design and code meet.
          </p>
        </div>
      </div>
      <Image
        className="pointer-events-none mx-auto h-auto w-full max-w-3xl self-start select-none md:mt-12 md:max-w-none"
        src={illustration}
        alt="Illustration of Viktoriia with curly blue hair, waving hello"
        preload
        sizes="(min-width: 1440px) 640px, (min-width: 1024px) calc(50vw - 80px), (min-width: 768px) calc(50vw - 48px), (min-width: 640px) calc(100vw - 64px), calc(100vw - 32px)"
      />
      <ul className="flex flex-col gap-4 font-mono text-xs uppercase md:col-span-2 md:flex-row md:items-center md:justify-between md:gap-8 md:text-sm">
        <li className="md:flex-1">8 years in frontend</li>
        <li className="md:flex-1 md:border-x md:border-border md:px-6 md:text-center">
          Krak&oacute;w, Poland
        </li>
        <li className="md:flex-1 md:text-right">Open to remote roles</li>
      </ul>
    </section>
  );
}
