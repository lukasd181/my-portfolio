import Image from "next/image";
import hung from "@/assets/hung.jpg";
import Flame from "./Flame";

const InlineLink = ({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="text-accent underline-offset-4 hover:underline"
  >
    {children}
  </a>
);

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
      <div className="flow-root">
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
          Hey, I&apos;m Hung. I&apos;m a software engineer who builds for the
          web, mostly with React and TypeScript. Most recently I was at{" "}
          <InlineLink href="https://tech.walmart.com">
            Walmart Global Tech
          </InlineLink>
          , helping third-party sellers actually grow on Walmart Marketplace.
        </p>
        <p className="mt-4">Along the way, I</p>
        <ul className="mt-2 list-disc space-y-1 pl-5 marker:text-muted">
          <li>
            reshaped how sellers see their recommendations at{" "}
            <InlineLink href="https://tech.walmart.com">
              Walmart Global Tech
            </InlineLink>
          </li>
          <li>
            cut a portal&apos;s load time in half at{" "}
            <InlineLink href="https://www.beaconfireinc.com">
              BeaconFire
            </InlineLink>
          </li>
          <li>
            fed live market data to stock prediction models at{" "}
            <InlineLink href="https://www.union.edu">Union College</InlineLink>
          </li>
          <li>
            made trade signals go out in real time at{" "}
            <InlineLink href="https://solazu.com">Solazu</InlineLink>
          </li>
        </ul>
        <p className="mt-4">
          Outside of work, I like building things that scratch my own itch, from{" "}
          <InlineLink href="https://github.com/lukasd181/vizier">
            Vizier
          </InlineLink>
          , an AI coach that watches my Civ 6 games and tells me what I&apos;m
          missing, to{" "}
          <InlineLink href="https://github.com/lukasd181/clash-be">
            Clash
          </InlineLink>
          , a social app for martial artists that I&apos;m still building.
        </p>
        <p className="mt-4">
          I&apos;m the type who notices the small stuff. If something&apos;s
          almost right but not quite, it bugs me, and I&apos;ll usually just go
          fix it. But I&apos;m not precious about it either. If it&apos;s good,
          it ships.
        </p>
        <p className="mt-4">In my free time, you can find me</p>
        <ul className="mt-2 space-y-1">
          <li>🥊 training Muay Thai</li>
          <li>🏛️ playing one more turn of Civ 6</li>
          <li>🎬 watching a movie</li>
        </ul>
        <p className="mt-4">
          Always happy to meet new people and hear what you&apos;re working on.{" "}
          <InlineLink href="https://www.linkedin.com/in/hungduonggia">
            Let&apos;s chat!
          </InlineLink>
        </p>
      </div>
    </section>
  );
};

export default AboutMe;
