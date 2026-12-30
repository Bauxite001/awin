import { formatPhone, whatsappLink } from "@/lib/whatsapp";
import type { Settings } from "@/lib/types";
import { Picture } from "./Picture";
import { Reveal } from "./Reveal";

export function Enquire({ settings }: { settings: Settings }) {
  return (
    <section data-enquiry aria-labelledby="enquire-title" className="grid bg-pepper text-white md:grid-cols-6">
      <div className="page flex flex-col justify-between gap-12 py-16 md:col-span-4 md:py-24">
        <div>
          <h2 id="enquire-title" className="display text-[clamp(3rem,7.6vw,8.5rem)]">
            {settings.contact_heading}
          </h2>
          <p className="mt-8 max-w-[30em] text-[1.25rem]">{settings.contact_text}</p>
        </div>
        <div className="flex flex-col items-start gap-6">
          <a href={whatsappLink(settings)} target="_blank" rel="noopener" className="button button-light">
            Start a WhatsApp conversation
          </a>
          <a href={`tel:${settings.whatsapp.replace(/[^\d+]/g, "")}`} className="display text-[clamp(2.5rem,6vw,6.5rem)] underline-offset-[0.12em] hover:underline">
            {formatPhone(settings.whatsapp)}
          </a>
        </div>
      </div>
      <Reveal className="relative aspect-square overflow-hidden md:col-span-2 md:aspect-auto">
        <Picture photo={settings.contact_image} sizes="(min-width: 48rem) 34vw, 100vw" />
      </Reveal>
    </section>
  );
}
