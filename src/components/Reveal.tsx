"use client";
import { useEffect, useRef } from "react";
import { gsap, MOTION_OK } from "@/lib/gsap";

/** Lowers a photograph into place in three strips, like panels let down on a line. */
export function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = box.current;
    // Anything already on screen stays as it is, so nothing flashes.
    if (!element || element.getBoundingClientRect().top < window.innerHeight * 0.95) return;
    const media = gsap.matchMedia();
    media.add(MOTION_OK, () => {
      const strips = [{ y: 0 }, { y: 0 }, { y: 0 }];
      const draw = () => {
        const [a, b, c] = strips.map((strip) => `${strip.y}%`);
        element.style.clipPath = `polygon(0 0, 100% 0, 100% ${c}, 66.67% ${c}, 66.67% ${b}, 33.33% ${b}, 33.33% ${a}, 0 ${a})`;
      };
      draw();
      gsap.to(strips, {
        y: 100,
        duration: 0.95,
        ease: "power3.inOut",
        stagger: 0.13,
        // The whole element is clipped away until it starts, so its top edge is what counts.
        scrollTrigger: { trigger: element, start: "top 86%", once: true },
        onUpdate: draw,
        onComplete: () => {
          element.style.clipPath = "";
        },
      });
      return () => {
        element.style.clipPath = "";
      };
    });
    return () => media.revert();
  }, []);

  return (
    <div ref={box} className={className}>
      {children}
    </div>
  );
}
