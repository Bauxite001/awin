"use client";
import { useEffect, useRef, useState } from "react";
import type { Photo } from "@/lib/types";

/**
 * A line dropped from the top of a cropped photograph onto its anchor.
 * It repeats the browser's own object-fit arithmetic, so it lands on the same spot at every screen size.
 */
export function PlumbLine({ photo, x, y }: { photo: Photo; x: number; y: number }) {
  const line = useRef<HTMLDivElement>(null);
  const [place, setPlace] = useState<{ left: number; height: number } | null>(null);
  const [dropped, setDropped] = useState(false);

  useEffect(() => {
    const frame = line.current?.parentElement;
    if (!frame) return;
    const measure = () => {
      const { clientWidth: w, clientHeight: h } = frame;
      const width = photo.width || 3;
      const height = photo.height || 2;
      const scale = Math.max(w / width, h / height);
      const left = ((w - width * scale) * photo.fx) / 100 + (x / 100) * width * scale;
      const top = ((h - height * scale) * photo.fy) / 100 + (y / 100) * height * scale;
      const held = (value: number, max: number) => Math.min(max * 0.94, Math.max(max * 0.06, value));
      setPlace({ left: held(left, w), height: held(top, h) });
    };
    const size = new ResizeObserver(measure);
    size.observe(frame);
    const view = new IntersectionObserver(([entry]) => entry.isIntersecting && setDropped(true), { threshold: 0.45 });
    view.observe(frame);
    return () => {
      size.disconnect();
      view.disconnect();
    };
  }, [photo, x, y]);

  return (
    <div
      ref={line}
      aria-hidden="true"
      className="plumb"
      data-dropped={dropped && place !== null}
      style={{ left: place?.left ?? 0, height: place?.height ?? 0 }}
    >
      <div className="plumb-drop">
        <span className="absolute inset-y-0 -left-px w-0.5 bg-white shadow-[0_0_0_1px_var(--color-ink)]" />
        <svg viewBox="0 0 24 34" className="absolute top-full -left-3 -mt-2 w-6">
          <path d="M1 1H23L12 33Z" fill="var(--color-pepper)" stroke="var(--color-ink)" strokeWidth="1.5" />
        </svg>
      </div>
    </div>
  );
}
