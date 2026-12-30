import type { Settings } from "@/lib/types";

const DROPS = ["md:h-10", "md:h-28", "md:h-48"];

/** Three steps, each hung a little lower than the last. */
export function Steps({ settings }: { settings: Settings }) {
  const steps = [
    [settings.step_one_title, settings.step_one_text],
    [settings.step_two_title, settings.step_two_text],
    [settings.step_three_title, settings.step_three_text],
  ].filter(([title]) => title);
  if (!steps.length) return null;
  return (
    <section aria-labelledby="start-title" className="ruled ruled-dark bg-ink text-white">
      <h2 id="start-title" className="page display pt-20 pb-10 text-[clamp(2.75rem,6.4vw,7rem)] md:pt-32 md:pb-0">
        {settings.start_heading}
      </h2>
      <ol className="grid gap-12 pb-24 md:grid-cols-3 md:gap-0 md:pb-32">
        {steps.map(([title, text], i) => (
          <li key={title} className="page">
            <span aria-hidden="true" className={`ml-2.5 hidden w-0.5 bg-white md:block ${DROPS[i]}`} />
            <span aria-hidden="true" className="block w-5.5 border-x-11 border-t-[30px] border-x-transparent border-t-pepper" />
            <h3 className="display mt-6 text-[clamp(2rem,3.2vw,3.5rem)]">
              {i + 1}. {title}
            </h3>
            <p className="mt-3 max-w-[24em] text-[1.125rem]">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
