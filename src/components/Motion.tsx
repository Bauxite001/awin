"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, type ComponentProps, type MouseEvent } from "react";
import Lenis from "lenis";
import { gsap, MOTION_OK, ScrollTrigger } from "@/lib/gsap";

type MotionApi = {
  go: (href: string) => void;
  /** Stops and starts scrolling, for the opening and the menu. */
  hold: (held: boolean) => void;
  scrollTo: (top: number) => void;
};
const MotionContext = createContext<MotionApi>({ go: () => {}, hold: () => {}, scrollTo: () => {} });
export const useMotion = () => useContext(MotionContext);

/** Smooth scrolling, and the walls that drop between pages. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const lenis = useRef<Lenis | null>(null);
  const panels = useRef<HTMLDivElement>(null);
  const closed = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const media = gsap.matchMedia();
    // Touch screens keep their own scrolling, which is already smooth.
    media.add(`(hover: hover) and (pointer: fine) and ${MOTION_OK}`, () => {
      const instance = new Lenis({ lerp: 0.11, autoRaf: false });
      lenis.current = instance;
      instance.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => instance.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      return () => {
        gsap.ticker.remove(tick);
        instance.destroy();
        lenis.current = null;
      };
    });
    return () => media.revert();
  }, []);

  const open = useCallback(() => {
    clearTimeout(timer.current);
    if (!closed.current || !panels.current) return;
    closed.current = false;
    gsap.to(panels.current.children, {
      yPercent: 101,
      duration: 0.6,
      delay: 0.08,
      ease: "power3.inOut",
      stagger: 0.045,
      onComplete: () => gsap.set(panels.current, { visibility: "hidden" }),
    });
  }, []);

  useEffect(() => {
    if (!closed.current) return;
    lenis.current?.scrollTo(0, { immediate: true, force: true });
    if (!lenis.current) window.scrollTo(0, 0);
    const frame = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      open();
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, open]);

  const go = useCallback(
    (href: string) => {
      const path = new URL(href, window.location.href).pathname;
      const still = !window.matchMedia(MOTION_OK).matches;
      if (closed.current) return;
      if (path === window.location.pathname || still || !panels.current) {
        router.push(href);
        return;
      }
      closed.current = true;
      const walls = panels.current.children;
      router.prefetch(href);
      gsap.killTweensOf(walls);
      gsap.set(panels.current, { visibility: "visible" });
      gsap.fromTo(
        walls,
        { yPercent: -101 },
        {
          yPercent: 0,
          duration: 0.45,
          ease: "power3.inOut",
          stagger: 0.045,
          onComplete: () => {
            router.push(href);
            // Never leave a visitor behind the wall if a page is slow.
            timer.current = setTimeout(open, 5000);
          },
        },
      );
    },
    [router, open],
  );

  const hold = useCallback((held: boolean) => {
    if (held) lenis.current?.stop();
    else lenis.current?.start();
    document.documentElement.style.overflow = held ? "hidden" : "";
  }, []);

  const scrollTo = useCallback((top: number) => {
    if (lenis.current) lenis.current.scrollTo(top, { duration: 0.9 });
    else window.scrollTo({ top, behavior: window.matchMedia(MOTION_OK).matches ? "smooth" : "auto" });
  }, []);

  return (
    <MotionContext value={{ go, hold, scrollTo }}>
      {children}
      <div ref={panels} aria-hidden="true" className="pointer-events-none invisible fixed inset-0 z-80 flex overflow-hidden">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="-mr-px h-full flex-1 bg-ink" />
        ))}
      </div>
    </MotionContext>
  );
}

/** A normal link, with the walls dropping between the two pages. */
export function WallLink({ href, onClick, ...props }: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  const { go } = useMotion();
  return (
    <Link
      {...props}
      href={href}
      onClick={(event: MouseEvent<HTMLAnchorElement>) => {
        onClick?.(event);
        if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button) return;
        event.preventDefault();
        go(href);
      }}
    />
  );
}
