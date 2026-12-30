import type { Metadata } from "next";
import { Enquire } from "@/components/Enquire";
import { PageTitle } from "@/components/PageTitle";
import { Picture } from "@/components/Picture";
import { Reveal } from "@/components/Reveal";
import { Steps } from "@/components/Steps";
import { getContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description: "Wall treatments, complete interior decoration, lighting, furniture arrangement, finishes and styling.",
};

export default async function ServicesPage() {
  const { services, settings } = await getContent();
  return (
    <>
      <PageTitle>Services</PageTitle>
      <ul>
        {services.map((service, i) => {
          const flip = i % 2 === 1;
          return (
            <li key={service.id} className="grid border-t border-ink/15 md:min-h-[36vw] md:grid-cols-6">
              <Reveal className={`relative aspect-[4/3] overflow-hidden md:col-span-3 md:aspect-auto ${flip ? "md:order-2" : ""}`}>
                <Picture photo={service.image} sizes="(min-width: 48rem) 50vw, 100vw" />
              </Reveal>
              <div className={`page flex flex-col justify-between gap-8 py-10 md:col-span-3 ${["bg-mist", "bg-white", "bg-steel"][i % 3]}`}>
                <h2 className="display text-[clamp(2.5rem,5vw,5.5rem)]">{service.title}</h2>
                <p className="max-w-[26em] text-[1.25rem]">{service.description}</p>
              </div>
            </li>
          );
        })}
      </ul>
      <Steps settings={settings} />
      <Enquire settings={settings} />
    </>
  );
}
