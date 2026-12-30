export function PageTitle({ children }: { children: React.ReactNode }) {
  return <h1 className="ruled page display pt-32 pb-12 text-[clamp(4.5rem,16vw,17.5rem)] leading-[0.92]! md:pt-40 md:pb-16">{children}</h1>;
}
