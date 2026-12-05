const NameBanner = () => {
  return (
    <header className="mx-4 flex max-w-[calc(var(--content-width)-2rem)] flex-col gap-2 pt-4 lg:mx-0 lg:px-4">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h1 className="squiggle-text font-serif text-[34px] leading-none font-medium tracking-tight">
          hung duong
        </h1>
        <p className="squiggle-text font-mono text-[13px] text-muted">
          /hung zuong/ <span className="font-serif text-[15px] italic">n.</span>
        </p>
      </div>
      <p className="flex gap-2 leading-snug">
        <span className="font-mono text-[13px] leading-6 text-muted">1.</span>
        <span>a software engineer.</span>
      </p>
      <p className="flex gap-2 leading-snug">
        <span className="font-mono text-[13px] leading-6 text-muted">2.</span>
        <span>a martial arts enthusiast.</span>
      </p>
      {/* A hand-drawn divider; the padding leaves the boil room to move. */}
      <div aria-hidden="true" className="squiggle mt-2 py-1.5">
        <div className="h-0.5 rounded-full bg-rule" />
      </div>
    </header>
  );
};

export default NameBanner;
