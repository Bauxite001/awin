/** Outlines of the AWIN mark, 0 to 100 high. A and W share a wall; the I is a plumb line. */
export const MARK = {
  viewBox: "-7 0 303 100",
  aw: "M-6.8 120 34 0 68 100 102 0 136 100 176.8 -20",
  bar: "M10.5 71H57.5",
  cord: "M205 0V80",
  bob: "M196.5 74H213.500L205 100Z",
  n: "M240 120V0L288 100V-20",
  stroke: 11.5,
};

/** The initials of Anchored Walls Interiors Nigeria. With `full`, the name is written out beside them. */
export function Logo({ className = "", full = false, decorative = false }: { className?: string; full?: boolean; decorative?: boolean }) {
  const mark = (
    <svg
      viewBox={MARK.viewBox}
      className={`block h-auto overflow-hidden ${full ? "w-full" : className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={MARK.stroke}
      {...(decorative || full ? { "aria-hidden": true } : { role: "img", "aria-label": "AWIN, Anchored Walls Interiors Nigeria" })}
    >
      <path d={MARK.aw} strokeMiterlimit={10} />
      <path d={MARK.bar} strokeWidth={9} />
      <path d={MARK.cord} strokeWidth={5} />
      <path d={MARK.n} strokeMiterlimit={10} />
      <path d={MARK.bob} fill="var(--color-pepper)" stroke="none" />
    </svg>
  );
  if (!full) return mark;
  return (
    <span className={`block ${className}`}>
      {mark}
      <span className="display mt-4 block text-[1.125rem] tracking-normal">Anchored Walls Interiors Nigeria</span>
    </span>
  );
}
