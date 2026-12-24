import { Reveal } from "./Reveal";

export function SectionHeading({ index, label, title, intro, dark = false, id }) {
  return (
    <header className="mb-14 md:mb-20">
      <Reveal className={`flex items-center gap-4 ${dark ? "text-paper/60" : ""}`}>
        <span className={`eyebrow ${dark ? "text-paper/60" : ""}`}>{index}</span>
        <span className={`h-px w-10 ${dark ? "bg-paper/25" : "bg-line-strong"}`} aria-hidden />
        <span className={`eyebrow ${dark ? "text-paper/60" : ""}`}>{label}</span>
      </Reveal>
      <Reveal as="h2" id={id} delay={0.05} className={`h2 mt-6 max-w-[16ch] ${dark ? "text-paper" : ""}`}>
        {title}
      </Reveal>
      {intro && (
        <Reveal
          as="p"
          delay={0.1}
          className={`mt-6 max-w-[56ch] text-[1.05rem] leading-relaxed ${dark ? "text-paper/70" : "text-muted"}`}
        >
          {intro}
        </Reveal>
      )}
    </header>
  );
}
