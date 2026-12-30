"use client";
import { useRef } from "react";

/** The A and W of the logo, repeated as a wall. A brighter layer follows the pointer. */
export function WallPattern({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const wall = useRef<HTMLDivElement>(null);
  const layer = (id: string, colour: string) => (
    <svg aria-hidden="true" className="absolute inset-0 h-full w-full">
      <defs>
        <pattern id={id} width="68" height="200" patternUnits="userSpaceOnUse" patternTransform="scale(0.62)">
          <path d="M-34 100 0 0 34 100 68 0 102 100M-34 100 0 200 34 100 68 200 102 100" fill="none" stroke={colour} strokeWidth="5" strokeMiterlimit="10" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
  return (
    <div
      ref={wall}
      className={`relative overflow-hidden ${className}`}
      onPointerMove={(event) => {
        const box = event.currentTarget.getBoundingClientRect();
        wall.current?.style.setProperty("--px", `${event.clientX - box.left}px`);
        wall.current?.style.setProperty("--py", `${event.clientY - box.top}px`);
      }}
    >
      {layer("wall-quiet", "#262c62")}
      <div
        className="absolute inset-0"
        style={{ maskImage: "radial-gradient(circle 15rem at var(--px, 78%) var(--py, 30%), #000 0, transparent 100%)" }}
      >
        {layer("wall-lit", "var(--color-pepper)")}
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}
