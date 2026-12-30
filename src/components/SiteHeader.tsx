"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "./Logo";
import { WallLink, useMotion } from "./Motion";

const LINKS = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader({ whatsapp, phone, tel }: { whatsapp: string; phone: string; tel: string }) {
  const pathname = usePathname();
  const { hold } = useMotion();
  const menu = useRef<HTMLDialogElement>(null);
  const [hidden, setHidden] = useState(false);
  const [past, setPast] = useState(false);
  const home = pathname === "/";
  const overHero = home && !past;

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setPast(y > window.innerHeight - 90);
      if (Math.abs(y - last) < 6) return;
      setHidden(y > last && y > 160);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => menu.current?.close();

  return (
    <>
      <a href="#content" className="button fixed top-3 left-3 z-70 -translate-y-24 focus:translate-y-0">
        Skip to content
      </a>
      <header
        data-site-header
        className={`page fixed inset-x-0 top-0 z-60 flex h-[4.5rem] items-center justify-between transition-[translate,background-color] duration-500 ease-wall focus-within:translate-y-0 lg:h-20 ${
          hidden ? "-translate-y-full" : ""
        } ${overHero ? "text-white" : "bg-mist"}`}
      >
        <WallLink href="/" aria-label="Anchored Walls Interiors Nigeria, home" className="flex items-center gap-5 py-2">
          <Logo decorative className="w-[6.25rem] lg:w-[7.25rem]" />
          <span className="display hidden max-w-[10em] text-[0.9375rem] leading-[1.15]! tracking-normal! sm:block">Anchored Walls Interiors Nigeria</span>
        </WallLink>
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {LINKS.map((link) => (
            <WallLink
              key={link.href}
              href={link.href}
              aria-current={pathname.startsWith(link.href) ? "page" : undefined}
              className="py-3 underline-offset-[0.4em] hover:underline aria-[current=page]:underline"
            >
              {link.label}
            </WallLink>
          ))}
          <a href={tel} className={`button min-h-11! px-4! ${overHero ? "button-light" : ""}`}>
            {phone}
          </a>
        </nav>
        <button
          type="button"
          aria-haspopup="dialog"
          className="-mr-3 min-h-12 px-3 md:hidden"
          onClick={() => {
            menu.current?.showModal();
            hold(true);
          }}
        >
          Menu
        </button>
      </header>

      <dialog
        ref={menu}
        aria-label="Menu"
        onClose={() => hold(false)}
        className="ruled ruled-dark fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-ink text-white"
      >
        <div className="page flex min-h-full flex-col justify-between pb-8">
          <div className="flex h-[4.5rem] items-center justify-between">
            <Logo decorative className="w-[6.25rem]" />
            <button type="button" className="-mr-3 min-h-12 px-3" onClick={closeMenu}>
              Close
            </button>
          </div>
          <nav aria-label="Menu" className="flex flex-col py-8">
            {[{ href: "/", label: "Home" }, ...LINKS].map((link) => {
              const current = link.href === "/" ? home : pathname.startsWith(link.href);
              return (
                <WallLink key={link.href} href={link.href} onClick={closeMenu} aria-current={current ? "page" : undefined} className="display flex items-center gap-4 py-2.5 text-[clamp(3rem,15vw,5.5rem)]">
                  {link.label}
                  {current && <span aria-hidden="true" className="mt-2 border-x-10 border-t-[26px] border-x-transparent border-t-pepper" />}
                </WallLink>
              );
            })}
          </nav>
          <div className="flex flex-col items-start gap-4">
            <a href={whatsapp} target="_blank" rel="noopener" className="button button-pepper">
              Discuss your project
            </a>
            <a href={tel} className="link">
              Call {phone}
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
