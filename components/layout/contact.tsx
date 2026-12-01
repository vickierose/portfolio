import Link from "@/components/ui/link";

export default function Contact() {
  return (
    <section
      className="my-8 flex flex-col items-start justify-between gap-8 rounded-2xl bg-surface-contact px-6 py-10 md:mt-0 md:mb-12 md:flex-row md:items-center md:px-8 md:py-12"
      id="contact"
      aria-labelledby="contact-title"
    >
      <h2
        id="contact-title"
        className="font-serif text-2xl leading-tight lg:text-3xl"
      >
        Have something interesting in mind?
        <br />
        Let&apos;s bring it to life.
      </h2>
      <Link variant="cta" href="mailto:hello@example.com">
        Get in touch
      </Link>
    </section>
  );
}
