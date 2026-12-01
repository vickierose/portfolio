import Image from "next/image";
import Link from "@/components/ui/link";
import dreamArchivePreview from "@/public/dream-archive-preview.png";

export default function SelectedWork() {
  return (
    <section
      className="pt-6 pb-12 md:pt-8 md:pb-24"
      aria-labelledby="selected-work-title"
    >
      <h2
        id="selected-work-title"
        className="mb-6 font-mono text-base leading-5 uppercase"
      >
        Selected work
      </h2>
      <article aria-labelledby="dream-archive-title">
        <div className="grid items-center gap-6 md:grid-cols-12 md:gap-8">
          <div className="aspect-[1.89] overflow-hidden rounded-2xl border border-border md:col-span-10">
            <Image
              className="h-full w-full object-cover object-top"
              src={dreamArchivePreview}
              alt="Dream Archive journal with dream entries, moods, and symbols"
              sizes="(min-width: 1440px) 1064px, (min-width: 1024px) 76vw, (min-width: 768px) 78vw, 100vw"
            />
          </div>
          <p className="mx-auto max-w-56 -rotate-6 text-center font-handwritten text-2xl lg:text-3xl text-accent md:col-span-2 md:-rotate-12">
            Personal curiosity turned into a product!
          </p>
        </div>
        <div className="mt-6 flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h3
              id="dream-archive-title"
              className="mb-3 font-serif text-3xl leading-tight lg:text-4xl"
            >
              Dream Archive
            </h3>
            <p className="mb-3">
              A personal dream journal to capture, explore and reflect on
              dreams.
            </p>
            <p className="font-mono text-xs leading-5 uppercase">
              Design &amp; development / Next.js - TypeScript - Tailwind CSS
            </p>
          </div>
          <div className="flex shrink-0 flex-col items-start gap-3">
            <Link variant="cta" href="/work">
              View case
            </Link>
            <Link
              variant="cta"
              href="https://www.dream-archive.space/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Live site
            </Link>
          </div>
        </div>
      </article>
    </section>
  );
}
