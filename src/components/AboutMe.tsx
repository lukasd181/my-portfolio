import Image from "next/image";
import hung from "@/assets/hung.jpg";
import Flame from "./Flame";

const AboutMe = () => {
  return (
    <section
      id="about"
      className="flex max-w-prose scroll-mt-16 flex-col gap-4 p-4 leading-relaxed lg:scroll-mt-12"
    >
      <div className="flex items-center gap-2">
        <h2 className="squiggle-text font-mono text-xs tracking-widest text-muted uppercase">
          About
        </h2>
        <Flame />
      </div>
      {/* A block (not flex) wrapper, so the photo can float beside the text on wider screens. */}
      <div className="flow-root [&>p:not(:first-of-type)]:mt-4">
        <figure className="mx-auto mb-4 w-48 sm:float-right sm:mt-1 sm:mb-3 sm:ml-6 sm:w-44">
          <div data-photo className="relative">
            <Image
              src={hung}
              alt="Hung on a pier by the ocean on a sunny day"
              placeholder="blur"
              sizes="(min-width: 640px) 11rem, 12rem"
              className="h-auto w-full dark:brightness-90"
            />
            {/* A hand-drawn frame, boiling like the page's other lines. */}
            <div
              aria-hidden="true"
              className="squiggle pointer-events-none absolute -inset-1 border-2 border-ink/70"
            />
          </div>
          <figcaption className="mt-2 text-center font-mono text-[11px] text-muted">
            at the pier
          </figcaption>
        </figure>
        <p>
          Hey, I&apos;m Hung. I build stuff for the web, mostly with React and
          TypeScript.
        </p>
        <p>
          Most recently, I was at Walmart Global Tech, working on tools that help
          third-party sellers actually grow on Walmart Marketplace. One of the
          bigger things I worked on was reshaping how sellers see their
          recommendations, grouping them, prioritizing them, and turning them into
          something people could actually look at and know what to do next.
        </p>
        <p>
          I&apos;m the type who notices the small stuff. A weird edge case, a
          landing page that feels a second too slow, a test build that takes too
          long, or something that&apos;s almost right but not quite. That stuff
          bugs me, and I&apos;ll usually just go fix it. But I&apos;m not precious
          about it either. If it&apos;s good, it ships.
        </p>
        <p>
          Outside of work, I spend a good chunk of my time on the mats training in
          Muay Thai, chasing the same kind of small improvements that I chase in
          code. When I&apos;m not training, I&apos;m probably deep into CIV 6 or
          watching a movie.
        </p>
      </div>
    </section>
  );
};

export default AboutMe;
