import { certifications, education } from "../../data/portfolio";
import { ArrowUpRight } from "../ui/Icons";
import { Reveal } from "../ui/Reveal";

export function Education() {
  return (
    <section id="education" data-section="education" data-scene="education" aria-labelledby="education-title" className="section border-t border-line">
      <div className="container-page relative z-[2] grid gap-12 lg:grid-cols-12 lg:gap-10 lg:pr-[24%]">
        <Reveal className="lg:col-span-4">
          <div className="flex items-center gap-4">
            <span className="eyebrow">05</span>
            <span className="h-px w-10 bg-line-strong" aria-hidden />
            <span className="eyebrow">Credentials</span>
          </div>
          <h2 id="education-title" className="h2 mt-6 text-[clamp(2rem,4vw,3.25rem)]">
            Education &amp; <span className="serif-accent">certifications</span>
          </h2>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2 lg:col-span-8">
          <Reveal className="flex flex-col justify-between rounded-2xl border border-line-strong p-7 md:p-8">
            <div>
              <h3 className="eyebrow">Education</h3>
              <p className="mt-6 text-[1.35rem] font-semibold leading-tight tracking-[-0.02em]">{education.degree}</p>
              <p className="mt-2 text-[1rem] text-ink-2">{education.school}</p>
            </div>
            <p className="mt-10 flex flex-wrap justify-between gap-2 border-t border-line pt-4 font-mono text-[0.78rem] text-muted">
              <span>{education.place}</span>
              <time>{education.period}</time>
            </p>
          </Reveal>

          <Reveal delay={0.08} className="rounded-2xl border border-line-strong p-7 md:p-8">
            <h3 className="eyebrow">Certifications</h3>
            <ul className="mt-4">
              {certifications.map((cert) => (
                <li key={cert.title} className="border-b border-line last:border-b-0">
                  <a
                    href={cert.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group/cert flex items-start justify-between gap-4 py-5"
                  >
                    <span>
                      <span className="block text-[1.1rem] font-semibold leading-snug tracking-[-0.015em]">{cert.title}</span>
                      <span className="mt-1 block text-[0.92rem] text-muted">{cert.issuer}</span>
                    </span>
                    <span className="mt-1 inline-flex shrink-0 items-center gap-1.5 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-muted transition-colors group-hover/cert:text-accent">
                      View
                      <ArrowUpRight width={14} height={14} />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
