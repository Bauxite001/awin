"use client";
import { useEffect, useRef } from "react";
import { gsap, MOTION_OK } from "@/lib/gsap";
import { MARK } from "./Logo";
import { useMotion } from "./Motion";

/**
 * A plumb line drops and settles, the initials are drawn out from it, and six wall panels
 * turn away to show the first room. Plays on every load of the homepage, but not when returning
 * to it from another page. Any click, key or scroll skips it.
 */
export function Opening() {
  const root = useRef<HTMLDivElement>(null);
  const { hold } = useMotion();

  useEffect(() => {
    const overlay = root.current;
    const hero = document.querySelector<HTMLElement>("[data-hero]");
    const page = document.documentElement;
    if (!overlay || !hero || page.dataset.opened !== undefined || !window.matchMedia(MOTION_OK).matches) return;

    const find = (name: string) => overlay.querySelector<SVGElement>(`[data-part="${name}"]`)!;
    const mark = overlay.querySelector<SVGSVGElement>(".opening-mark")!;
    const walls = overlay.querySelectorAll(".opening-panel");
    const header = document.querySelector("[data-site-header]");
    const late = hero.querySelectorAll("[data-hero-late]");
    // Height of the screen above the mark, in the mark's own units.
    const above = (mark.getBoundingClientRect().top / mark.getBoundingClientRect().height) * 100 + 20;

    let photoReady = false;
    const finish = () => {
      page.dataset.opened = "";
      window.history.scrollRestoration = "auto";
      hold(false);
      stopListening();
    };

    // After a reload the browser would return to the old scroll position, behind the wall.
    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    hold(true);
    find("line").setAttribute("d", `M205 ${-above}V80`);
    const timeline = gsap
      .timeline({ onComplete: finish })
      .set([header, ...late], { autoAlpha: 0 }, 0)
      .set(overlay.querySelectorAll("[data-draw]"), { strokeDasharray: 1, strokeDashoffset: 1 }, 0)
      .set(find("plumb"), { y: -above - 110 }, 0)
      .add(() => {
        overlay.dataset.ready = "";
      }, 0)
      .to(find("plumb"), { y: 0, duration: 0.6, ease: "power2.in" }, 0.1)
      .fromTo(
        find("plumb"),
        { rotation: 0, svgOrigin: `205 ${-above}` },
        { keyframes: { rotation: [0, 2.6, -1.7, 0.9, -0.35, 0] }, duration: 0.95, ease: "none" },
        0.7,
      )
      .to(find("aw"), { strokeDashoffset: 0, duration: 0.75, ease: "power2.inOut" }, 0.85)
      .to(find("n"), { strokeDashoffset: 0, duration: 0.6, ease: "power2.inOut" }, 0.95)
      .to(find("bar"), { strokeDashoffset: 0, duration: 0.3 }, 1.35)
      .to(overlay.querySelector("[data-part=name]"), { autoAlpha: 1, duration: 0.35 }, 1.4)
      .add(() => {
        if (!photoReady) timeline.pause();
      }, 1.95)
      .to(mark.parentElement, { autoAlpha: 0, duration: 0.25 }, 2)
      .to(
        walls,
        { rotationY: (i) => (i < 3 ? -96 : 96), duration: 0.85, ease: "power3.inOut", stagger: { each: 0.07, from: "center" } },
        2.05,
      )
      .to([header, ...late], { autoAlpha: 1, duration: 0.45, stagger: 0.07, clearProps: "opacity,visibility" }, 2.6);

    // The wall waits for the photograph behind it, but never for more than three seconds.
    const continueOpening = () => {
      photoReady = true;
      if (timeline.paused()) timeline.play();
    };
    const photo = hero.querySelector<HTMLImageElement>("[data-hero-photo] img");
    const patience = setTimeout(continueOpening, 3000);
    if (photo) photo.decode().then(continueOpening, continueOpening);
    else continueOpening();

    const skip = () => {
      photoReady = true;
      timeline.progress(1);
    };
    const events = ["pointerdown", "keydown", "wheel", "touchmove"] as const;
    const stopListening = () => events.forEach((event) => window.removeEventListener(event, skip));
    events.forEach((event) => window.addEventListener(event, skip, { passive: true }));

    return () => {
      clearTimeout(patience);
      timeline.kill();
      stopListening();
      window.history.scrollRestoration = "auto";
      hold(false);
      gsap.set([header, ...late], { clearProps: "opacity,visibility" });
    };
  }, [hold]);

  return (
    <>
      <noscript>
        <style>{".opening{display:none}"}</style>
      </noscript>
      <div ref={root} className="opening" aria-hidden="true">
        {Array.from({ length: 6 }, (_, i) => (
          <div
            key={i}
            className="opening-panel"
            style={{ left: `${(i * 100) / 6}%`, transformOrigin: i < 3 ? "left" : "right" }}
          />
        ))}
        <div className="relative w-[min(66vw,30rem)]">
          <svg viewBox={MARK.viewBox} className="opening-mark block w-full overflow-visible" fill="none" stroke="currentColor" strokeWidth={MARK.stroke}>
            <defs>
              <clipPath id="mark-edge">
                <path d="M-7 0H198V100H-7ZM212 0H296V100H212Z" />
              </clipPath>
            </defs>
            <g clipPath="url(#mark-edge)" strokeMiterlimit={10}>
              <path data-part="aw" data-draw pathLength={1} d={MARK.aw} />
              <path data-part="bar" data-draw pathLength={1} d={MARK.bar} strokeWidth={9} />
              <path data-part="n" data-draw pathLength={1} d={MARK.n} />
            </g>
            <g data-part="plumb">
              <path data-part="line" d={MARK.cord} strokeWidth={5} />
              <path d={MARK.bob} fill="var(--color-pepper)" stroke="none" />
            </g>
          </svg>
          <p data-part="name" className="display invisible mt-8 text-center text-[clamp(1rem,1.6vw,1.375rem)] tracking-normal">
            Anchored Walls Interiors Nigeria
          </p>
        </div>
      </div>
    </>
  );
}
