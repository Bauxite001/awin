"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, MOTION_OK } from "@/lib/gsap";
import type { Photo } from "@/lib/types";
import { WallLink } from "./Motion";
import { Picture } from "./Picture";

export type HeroRoom = { slug: string; title: string; anchor: string; photo: Photo };
const PANELS = Array.from({ length: 6 }, (_, i) => i);
const REST = 7000;

/** A wall of six panels. Each one pivots to show its part of the next room. */
export function Hero({ heading, line, whatsapp, rooms }: { heading: string; line: string; whatsapp: string; rooms: HeroRoom[] }) {
  const stage = useRef<HTMLDivElement>(null);
  const turning = useRef(false);
  const waiting = useRef(false);
  const [shown, setShown] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [ready, setReady] = useState(false);
  const count = rooms.length;
  const next = count ? (shown + 1) % count : 0;

  // The backs of the panels load after the page itself has.
  useEffect(() => {
    const timer = setTimeout(() => setReady(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  const turn = useCallback(async () => {
    const root = stage.current;
    if (!root || turning.current || count < 2) return;
    if (!window.matchMedia(MOTION_OK).matches) {
      setShown((now) => (now + 1) % count);
      return;
    }
    const wall = root.querySelector<HTMLElement>("[data-wall]");
    if (!wall) {
      // Asked for before the panels were there: build them now, and turn as soon as they are.
      waiting.current = true;
      setReady(true);
      return;
    }
    turning.current = true;
    const photos = Array.from(wall.querySelectorAll("img"));
    await Promise.race([Promise.allSettled(photos.map((photo) => photo.decode())), new Promise((done) => setTimeout(done, 2500))]);
    if (!stage.current) return;
    const base = root.querySelector("[data-hero-photo]");
    gsap.set(wall, { visibility: "visible" });
    gsap.set(base, { visibility: "hidden" });
    gsap.to(wall.children, {
      rotationY: 180,
      duration: 1.15,
      ease: "power2.inOut",
      stagger: 0.09,
      onComplete: () => setShown((now) => (now + 1) % count),
    });
  }, [count]);

  useEffect(() => {
    if (!ready || !waiting.current) return;
    waiting.current = false;
    turn();
  }, [ready, turn]);

  // Once the new room is the resting picture, the panels go back to their starting side, unseen.
  useEffect(() => {
    const root = stage.current;
    if (!root || !turning.current) return;
    let live = true;
    const base = root.querySelector<HTMLElement>("[data-hero-photo]")!;
    const wall = root.querySelector<HTMLElement>("[data-wall]")!;
    const photo = base.querySelector("img");
    const settle = () => {
      if (!live) return;
      gsap.set(base, { visibility: "visible" });
      gsap.set(wall, { visibility: "hidden" });
      gsap.set(wall.children, { rotationY: 0 });
      turning.current = false;
    };
    if (photo) photo.decode().then(settle, settle);
    else settle();
    return () => {
      live = false;
    };
  }, [shown]);

  useEffect(() => {
    if (!playing || !ready || count < 2 || !window.matchMedia(MOTION_OK).matches) return;
    const timer = setInterval(() => {
      const box = stage.current?.getBoundingClientRect();
      if (!document.hidden && box && box.bottom > window.innerHeight * 0.4) turn();
    }, REST);
    return () => clearInterval(timer);
  }, [playing, ready, count, turn, shown]);

  const room = rooms[shown];
  const after = rooms[next];
  // While the panels turn, their fronts must keep showing the room they started with.
  return (
    <section data-hero aria-label="Introduction" className="relative h-svh min-h-[38rem] overflow-hidden bg-ink text-white">
      <div ref={stage} className="pivot-stage absolute inset-0">
        <div data-hero-photo className="absolute inset-0">
          {room && <Picture photo={room.photo} sizes="100vw" priority />}
        </div>
        {ready && count > 1 && (
          <div data-wall aria-hidden="true" className="invisible absolute inset-0 [transform-style:preserve-3d]">
            {PANELS.map((i) => (
              <div key={i} className="pivot-panel" style={{ left: `${(i * 100) / 6}%` }}>
                {[room, after].map((side, s) => (
                  <div key={s} className={`pivot-face ${s ? "pivot-back" : ""}`}>
                    <div className="pivot-view" style={{ left: `${-i * 100}%` }}>
                      <Picture photo={side.photo} sizes="100vw" alt="" />
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="ruled ruled-dark pointer-events-none absolute inset-0 bg-[rgb(12_14_38/0.46)]" />

      <div className="page pointer-events-none absolute inset-x-0 bottom-0 grid gap-8 pb-6 *:pointer-events-auto lg:grid-cols-6 lg:items-end lg:gap-0 lg:pb-10">
        <div className="lg:col-span-4 lg:pr-10">
          <h1 data-hero-late className="display text-[clamp(3rem,7.4vw,8.25rem)]">
            {heading}
          </h1>
          <div data-hero-late className="mt-6 flex flex-col gap-5 md:mt-8 md:flex-row md:items-center md:gap-8">
            <a href={whatsapp} target="_blank" rel="noopener" className="button button-pepper shrink-0 self-start whitespace-nowrap">
              Discuss your project
            </a>
            <p className="max-w-[24em]">{line}</p>
          </div>
        </div>
        {room && (
          <div data-hero-late className="flex items-stretch bg-white text-ink md:justify-self-start lg:col-span-2 lg:col-start-5 lg:justify-self-end">
            {count > 1 && (
              <div className="relative hidden w-28 shrink-0 md:block lg:w-36">
                <Picture photo={after.photo} sizes="144px" alt="" />
              </div>
            )}
            <div className="flex flex-1 flex-col justify-between gap-3 p-4">
              <p className="leading-snug">
                <WallLink href={`/work/${room.slug}`} className="link">
                  {room.title}
                </WallLink>
                {room.anchor && <span className="block">Anchor: {room.anchor.toLowerCase()}</span>}
              </p>
              {count > 1 && (
                <div className="flex gap-2">
                  <button
                    type="button"
                    className="min-h-11 bg-ink px-4 whitespace-nowrap text-white hover:bg-pepper"
                    onClick={() => {
                      setPlaying(false);
                      turn();
                    }}
                  >
                    Next room
                  </button>
                  <button
                    type="button"
                    className="min-h-11 border border-ink px-4 hover:bg-steel motion-reduce:hidden"
                    aria-label={playing ? "Pause the changing rooms" : "Play the changing rooms"}
                    onClick={() => setPlaying(!playing)}
                  >
                    {playing ? "Pause" : "Play"}
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
