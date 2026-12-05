// The paper the page sits on, over the sky. Its edges are four hand-drawn lines that overshoot
// the corners like a sketch. Each line boils on its own, so the filter never redraws the whole page.
const EDGES = [
  "-top-1.5 -left-2 -right-2 py-1.5",
  "-bottom-1.5 -left-2 -right-2 py-1.5",
  "-left-1.5 -top-2 -bottom-2 px-1.5",
  "-right-1.5 -top-2 -bottom-2 px-1.5",
];

const Sheet = ({ children }: { children: React.ReactNode }) => {
  return (
    // Clips the sketch overshoot and the growing black hole at the screen edges, so phones never zoom out.
    // `clip` rather than `hidden`, which would break the sticky nav and sidebar.
    <div className="overflow-x-clip py-3 lg:py-10">
      {/* Centered with sky on both sides; once the screen is narrower than the content, it fills the width. */}
      <div
        data-sheet
        className="relative mx-auto w-full max-w-(--content-width) bg-paper lg:w-[calc(100%-3rem)] lg:max-w-[1040px]"
      >
        {EDGES.map((edge, i) => (
          // Above the sticky nav (z-10), whose paper background would otherwise cover the side lines.
          <div
            key={edge}
            aria-hidden="true"
            className={`squiggle pointer-events-none absolute z-11 ${edge}`}
          >
            <div
              className={`rounded-full bg-ink/70 ${i < 2 ? "h-0.5" : "h-full w-0.5"}`}
            />
          </div>
        ))}
        {children}
      </div>
    </div>
  );
};

export default Sheet;
