"use client";
import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import { photoUrl } from "@/lib/photo";
import type { ProjectPhoto } from "@/lib/types";
import { useMotion } from "./Motion";
import { Picture } from "./Picture";
import { Reveal } from "./Reveal";

/** Photographs and notes, side by side in the wall grid. Any photograph opens full screen. */
export function ProjectPhotos({ photos, title }: { photos: ProjectPhoto[]; title: string }) {
  const viewer = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(0);
  const { hold } = useMotion();
  const photo = photos[open];
  const step = (by: number) => setOpen((now) => (now + by + photos.length) % photos.length);
  const keys = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  };

  return (
    <>
      <ul className="ruled">
        {photos.map((item, i) => {
          const flip = i % 2 === 1;
          const words = item.label || item.note;
          return (
            <li key={item.path} className="grid md:grid-cols-6">
              <button
                type="button"
                aria-label={`Open photograph full screen: ${item.alt}`}
                className={`group relative block overflow-hidden ${words ? "md:col-span-4" : "md:col-span-6"} ${flip ? "md:order-2" : ""}`}
                onClick={() => {
                  setOpen(i);
                  viewer.current?.showModal();
                  hold(true);
                }}
              >
                <Reveal>
                  <div className="relative aspect-[4/3] md:aspect-[3/2]">
                    <Picture photo={item} sizes="(min-width: 48rem) 67vw, 100vw" />
                  </div>
                </Reveal>
              </button>
              {words && (
                <div className={`page flex flex-col justify-end py-8 md:col-span-2 md:py-10 ${["bg-mist", "bg-steel", "bg-white"][i % 3]}`}>
                  {item.label && <h2 className="display text-[clamp(2.25rem,3.9vw,4.25rem)]">{item.label}</h2>}
                  {item.note && <p className="mt-3 max-w-[24em] text-[1.125rem]">{item.note}</p>}
                </div>
              )}
            </li>
          );
        })}
      </ul>

      <dialog
        ref={viewer}
        aria-label={`${title}, photographs`}
        onClose={() => hold(false)}
        onKeyDown={keys}
        className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-ink text-white"
      >
        <div className="flex h-full flex-col">
          <div className="page flex h-[4.5rem] shrink-0 items-center justify-between">
            <p aria-live="polite">
              {open + 1} of {photos.length}
            </p>
            <button type="button" className="-mr-3 min-h-12 px-3" onClick={() => viewer.current?.close()}>
              Close
            </button>
          </div>
          <div className="relative min-h-0 flex-1">
            <Image src={photoUrl(photo.path)} alt={photo.alt} fill sizes="100vw" quality={80} className="object-contain" />
          </div>
          <div className="page flex h-[4.5rem] shrink-0 items-center justify-between">
            <button type="button" className="-ml-3 min-h-12 px-3" onClick={() => step(-1)}>
              Previous
            </button>
            <span>{photo.label}</span>
            <button type="button" className="-mr-3 min-h-12 px-3" onClick={() => step(1)}>
              Next
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
