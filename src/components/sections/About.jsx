import { about } from "../../data/portfolio";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export function About() {
  return (
    <section id="about" data-section="about" data-scene="about" aria-labelledby="about-title" className="section">
      <div className="container-page relative z-[2]">
        <div className="lg:w-[60%]">
          <SectionHeading
            id="about-title"
            index="01"
            label="About"
            title={
              <>
                Full-stack, from first screen to <span className="serif-accent">final deploy.</span>
              </>
            }
          />

          <Reveal as="p" className="text-[clamp(1.35rem,2.4vw,1.85rem)] font-medium leading-[1.3] tracking-[-0.02em]">
            {about.lead}
          </Reveal>
          <div className="mt-8 grid gap-5 text-[1.02rem] leading-relaxed text-muted md:grid-cols-2 md:gap-8">
            {about.body.map((paragraph, i) => (
              <Reveal as="p" key={i} delay={0.05 * i}>
                {paragraph}
              </Reveal>
            ))}
          </div>

          <dl className="mt-16 grid grid-cols-2 border-t border-line md:grid-cols-4">
            {about.facts.map((fact, i) => (
              <Reveal
                key={fact.label}
                delay={0.05 * i}
                className={`border-b border-line py-6 pr-4 md:border-b-0 ${i % 2 === 1 ? "pl-4 md:pl-0" : ""} ${
                  i > 0 ? "md:border-l md:pl-5" : ""
                }`}
              >
                <div className="flex flex-col-reverse">
                  <dt className="mt-3 text-[0.85rem] leading-snug text-muted">{fact.label}</dt>
                  <dd className="text-[clamp(1.5rem,2.6vw,2.1rem)] font-semibold leading-none tracking-[-0.03em]">
                    {fact.value}
                  </dd>
                </div>
              </Reveal>
            ))}
          </dl>

          <div className="mt-16">
            <Reveal as="h3" className="eyebrow">
              What I build
            </Reveal>
            <ul className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
              {about.capabilities.map((item, i) => (
                <Reveal as="li" key={item.title} delay={0.05 * i} className="bg-paper p-6 md:p-7">
                  <span className="font-mono text-xs text-muted">0{i + 1}</span>
                  <h4 className="mt-6 text-[1.15rem] font-semibold tracking-[-0.02em]">{item.title}</h4>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{item.text}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
