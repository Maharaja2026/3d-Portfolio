import { experience } from "../../data/portfolio";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export function Experience() {
  return (
    <section
      id="experience"
      data-section="experience"
      data-scene="experience"
      aria-labelledby="experience-title"
      className="section border-t border-line bg-paper-2/60"
    >
      <div className="container-page relative z-[2] lg:pr-[24%]">
        <SectionHeading
          id="experience-title"
          index="02"
          label="Experience"
          title={
            <>
              Three teams, one habit: <span className="serif-accent">ship it properly.</span>
            </>
          }
          intro="Nearly three years across three onsite roles, building web, mobile and backend features from requirements through release."
        />

        <ol className="relative">
          {experience.map((job, i) => (
            <li key={job.company} className="grid gap-6 border-t border-line-strong py-10 md:py-14 lg:grid-cols-12 lg:gap-10">
              <Reveal className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
                <p className="eyebrow flex flex-wrap items-center gap-3">
                  <time>{job.period}</time>
                  {i === 0 && (
                    <span className="rounded-full bg-accent px-2 py-0.5 text-[0.65rem] tracking-[0.1em] text-white">
                      Latest
                    </span>
                  )}
                </p>
                <p className="mt-4 text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-tight tracking-[-0.03em]">
                  {job.company}
                </p>
                <p className="mt-2 text-[0.9rem] text-muted">{job.location}</p>
              </Reveal>

              <Reveal delay={0.08} className="lg:col-span-8">
                <h3 className="text-[1.25rem] font-semibold tracking-[-0.02em] md:text-[1.4rem]">{job.role}</h3>
                <ul className="mt-5 space-y-3.5">
                  {job.points.map((point) => (
                    <li key={point} className="relative pl-6 text-[1rem] leading-relaxed text-ink-2">
                      <span aria-hidden className="absolute left-0 top-[0.7em] h-px w-3 bg-ink/40" />
                      {point}
                    </li>
                  ))}
                </ul>
                <ul className="mt-7 flex flex-wrap gap-2" aria-label={`Technologies used at ${job.company}`}>
                  {job.stack.map((tech) => (
                    <li key={tech} className="chip">
                      {tech}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
