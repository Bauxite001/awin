import type { Settings } from "@/lib/types";
import { formatPhone, whatsappLink } from "@/lib/whatsapp";
import { Logo } from "./Logo";
import { WallLink } from "./Motion";
import { WallPattern } from "./WallPattern";

export function SiteFooter({ settings, hasDemo }: { settings: Settings; hasDemo: boolean }) {
  return (
    <footer className="text-white">
      <WallPattern className="bg-ink">
        <div className="grid min-h-[70svh] place-items-center py-24">
          <div className="bg-ink px-8 py-10 lg:px-16 lg:py-14">
            <Logo full className="w-[min(66vw,26rem)] text-center" />
          </div>
        </div>
      </WallPattern>
      <div className="page flex flex-col gap-8 bg-ink pt-10 pb-28 md:flex-row md:justify-between md:pb-10">
        <div className="shrink-0">
          <p>
            <a className="hover:underline" href={whatsappLink(settings)} target="_blank" rel="noopener">
              WhatsApp {formatPhone(settings.whatsapp)}
            </a>
          </p>
          {settings.email && (
            <p>
              <a className="hover:underline" href={`mailto:${settings.email}`}>
                {settings.email}
              </a>
            </p>
          )}
          {settings.address && <p>{settings.address}</p>}
          {settings.instagram && (
            <p>
              <a className="hover:underline" href={settings.instagram} target="_blank" rel="noopener">
                Instagram
              </a>
            </p>
          )}
        </div>
        {hasDemo && (
          <p className="max-w-[34em] text-steel">
            The projects and photographs shown are demonstration content. They are not completed Anchored Walls projects.
          </p>
        )}
        <nav aria-label="Footer" className="flex gap-6">
          {["Work", "Services", "Contact"].map((label) => (
            <WallLink key={label} href={`/${label.toLowerCase()}`} className="hover:underline">
              {label}
            </WallLink>
          ))}
        </nav>
      </div>
    </footer>
  );
}
