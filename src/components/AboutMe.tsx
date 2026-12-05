const AboutMe = () => {
  return (
    <section
      id="about"
      className="flex max-w-prose scroll-mt-16 flex-col gap-4 p-4 leading-relaxed lg:scroll-mt-12"
    >
      <h2 className="squiggle font-mono text-xs tracking-widest text-muted uppercase">
        About
      </h2>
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
        long, or something that&apos;s
        <em className="font-serif text-[1.075em] leading-none"> almost</em> right but not
        quite. That stuff bugs me, and I&apos;ll usually just go fix it. But
        I&apos;m not precious about it either. If it&apos;s good, it ships.
      </p>
      <p>
        Outside of work, I spend a good chunk of my time on the mats training in
        Muay Thai, chasing the same kind of small improvements that I chase in
        code. When I&apos;m not training, I&apos;m probably deep into CIV 6 or
        watching a movie.
      </p>
    </section>
  );
};

export default AboutMe;
