import { skills } from "../../data/portfolio";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export function Skills() {
  return (
    <section
      id="skills"
      data-section="skills"
      data-scene="skills"
      aria-labelledby="skills-title"
      className="section border-t border-line bg-paper-2/60"
    >
      <div className="container-page relative z-[2] lg:pr-[24%]">
        <SectionHeading
          id="skills-title"
          index="04"
          label="Toolkit"
          title={
            <>
              The stack I <span className="serif-accent">work in.</span>
            </>
          }
          intro="Languages, frameworks and platforms I use in production work, grouped by where they sit in the product."
        />

        <dl className="border-b border-line-strong">
          {skills.map((row, i) => (
            <Reveal
              key={row.group}
              delay={0.03 * i}
              className="grid gap-4 border-t border-line-strong py-7 md:grid-cols-12 md:items-baseline md:gap-10 md:py-8"
            >
              <dt className="flex items-baseline gap-3 md:col-span-4 lg:col-span-3">
                <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[1.05rem] font-semibold tracking-[-0.01em]">{row.group}</span>
              </dt>
              <dd className="md:col-span-8 lg:col-span-9">
                <ul className="flex flex-wrap gap-x-2 gap-y-2.5">
                  {row.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-line bg-paper px-3.5 py-1.5 text-[0.95rem] text-ink-2 transition-colors duration-300 hover:border-ink hover:text-ink"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
