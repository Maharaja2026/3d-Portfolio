import { projects } from "../../data/portfolio";
import { ArrowUpRight } from "../ui/Icons";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

const IMAGE_SIZES = {
  "/projects/frogr.webp": [1600, 1000],
  "/projects/subin-tv.webp": [1600, 1000],
  "/projects/need-any-tool.webp": [1600, 825],
};

function Img({ src, alt, className = "", sizes = "(min-width: 1024px) 50vw, 100vw" }) {
  const [width, height] = IMAGE_SIZES[src] ?? [432, 960];
  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      loading="lazy"
      decoding="async"
      className={`block h-auto w-full ${className}`}
    />
  );
}

function BrowserVisual({ visual }) {
  return (
    <div className="overflow-hidden rounded-xl border border-line-strong bg-white shadow-[0_30px_60px_-30px_rgba(17,17,19,0.35)] transition-transform duration-700 ease-out group-hover:-translate-y-1">
      <div className="flex items-center gap-3 border-b border-line px-4 py-3">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-[#D9D5CC]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#D9D5CC]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#D9D5CC]" />
        </span>
        <span className="flex-1 truncate rounded-full bg-paper px-3 py-1 text-center font-mono text-[0.7rem] text-muted">
          {visual.url}
        </span>
      </div>
      <Img src={visual.src} alt={visual.alt} />
    </div>
  );
}

function PhonesVisual({ visual }) {
  return (
    <div className="flex items-end justify-center gap-3 sm:gap-5">
      {visual.images.map((image, i) => (
        <div
          key={image.src}
          className={`w-[30%] max-w-[180px] overflow-hidden rounded-[1.4rem] border-[5px] border-ink bg-ink shadow-[0_30px_50px_-25px_rgba(17,17,19,0.5)] transition-transform duration-700 ease-out ${
            i === 1 ? "-translate-y-6 group-hover:-translate-y-9" : "group-hover:-translate-y-2"
          }`}
        >
          <Img src={image.src} alt={image.alt} className="rounded-[1rem]" sizes="180px" />
        </div>
      ))}
    </div>
  );
}

function MetricsVisual({ project }) {
  const [hero, ...rest] = project.metrics;
  return (
    <div className="flex h-full flex-col justify-between gap-10 text-paper">
      <div>
        <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-paper/50">Performance work</p>
        <p className="mt-6 text-[clamp(3.5rem,8vw,6.5rem)] font-semibold leading-[0.9] tracking-[-0.05em]">
          {hero.value}
        </p>
        <p className="mt-3 max-w-[22ch] text-[1.05rem] text-paper/70">{hero.label}</p>
      </div>
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-paper/10">
        {rest.map((metric) => (
          <div key={metric.label} className="flex flex-col-reverse bg-ink p-5">
            <dt className="mt-2 text-[0.85rem] leading-snug text-paper/60">{metric.label}</dt>
            <dd className="text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-none tracking-[-0.03em]">
              {metric.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

const PANEL_STYLES = {
  browser: "bg-paper-3",
  phones: "bg-accent-soft",
  metrics: "bg-ink",
  image: "bg-[#E7EAE3]",
};

function ProjectVisual({ project }) {
  const { visual } = project;
  return (
    <div
      className={`relative overflow-hidden rounded-[1.5rem] p-5 sm:p-8 md:p-10 ${PANEL_STYLES[visual.type]} ${
        visual.type === "phones" ? "pt-14 sm:pt-16" : ""
      }`}
    >
      {visual.type === "browser" && <BrowserVisual visual={visual} />}
      {visual.type === "phones" && <PhonesVisual visual={visual} />}
      {visual.type === "metrics" && <MetricsVisual project={project} />}
      {visual.type === "image" && (
        <div className="overflow-hidden rounded-xl border border-line bg-white transition-transform duration-700 ease-out group-hover:-translate-y-1">
          <Img src={visual.src} alt={visual.alt} />
        </div>
      )}
    </div>
  );
}

function ProjectLinks({ links }) {
  if (!links.length) return null;
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      {links.map((link, i) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noreferrer"
          className={`btn h-11 px-5 text-[0.9rem] ${i === 0 ? "btn-primary" : "btn-ghost"}`}
        >
          {link.label}
          <ArrowUpRight width={16} height={16} />
        </a>
      ))}
    </div>
  );
}

function Project({ project, index }) {
  const flipped = index % 2 === 1;
  const featured = index === 0;
  const titleId = `project-${project.id}`;

  return (
    <article aria-labelledby={titleId} className="group grid items-start gap-8 lg:grid-cols-12 lg:gap-14">
      <Reveal className={`${featured ? "lg:col-span-7" : "lg:col-span-6"} ${flipped ? "lg:order-2" : ""} lg:sticky lg:top-28`}>
        <ProjectVisual project={project} />
      </Reveal>

      <Reveal delay={0.08} className={`${featured ? "lg:col-span-5" : "lg:col-span-6"} ${flipped ? "lg:order-1" : ""} lg:py-4`}>
        <p className="eyebrow flex items-center gap-3">
          <span>{String(index + 1).padStart(2, "0")}</span>
          <span className="h-px w-6 bg-line-strong" aria-hidden />
          <span>{project.category}</span>
        </p>
        <h3 id={titleId} className="mt-5 text-[clamp(2rem,3.6vw,2.9rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
          {project.name}
          <span className="sr-only">: </span>
          <span className="serif-accent mt-1 block text-[0.62em] text-muted">{project.tagline}</span>
        </h3>
        <p className="mt-6 text-[1.05rem] leading-relaxed text-ink-2">{project.summary}</p>

        <dl className="mt-8 space-y-5 border-t border-line pt-6">
          <div>
            <dt className="eyebrow">The problem</dt>
            <dd className="mt-2 text-[0.97rem] leading-relaxed text-muted">{project.problem}</dd>
          </div>
          <div>
            <dt className="eyebrow">My contribution</dt>
            <dd className="mt-2 text-[0.97rem] leading-relaxed text-muted">{project.contribution}</dd>
          </div>
          {project.visual.type !== "metrics" && project.metrics?.length > 0 && (
            <div>
              <dt className="eyebrow">Outcome</dt>
              <dd className="mt-2 text-[0.97rem] leading-relaxed text-muted">
                <span className="font-semibold text-ink">{project.metrics[0].value}</span> · {project.metrics[0].label}
              </dd>
            </div>
          )}
        </dl>

        <div className="mt-7">
          <h4 className="eyebrow">{project.apps ? "Apps in the portfolio" : "Key features"}</h4>
          <ul className="mt-3 grid gap-x-6 gap-y-2 text-[0.93rem] text-ink-2 sm:grid-cols-2">
            {(project.apps ?? project.features).map((item) => (
              <li key={item} className="flex gap-2.5">
                <span aria-hidden className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <ul className="mt-7 flex flex-wrap gap-2" aria-label={`${project.name} technology stack`}>
          {project.stack.map((tech) => (
            <li key={tech} className="chip">
              {tech}
            </li>
          ))}
        </ul>

        <ProjectLinks links={project.links} />
      </Reveal>
    </article>
  );
}

export function Projects() {
  return (
    <section id="work" data-section="work" data-scene="work" aria-labelledby="work-title" className="section border-t border-line">
      <div className="container-page relative z-[2] lg:pr-[24%]">
        <SectionHeading
          id="work-title"
          index="03"
          label="Selected work"
          title={
            <>
              Products built and <span className="serif-accent">shipped.</span>
            </>
          }
          intro="A marketplace, a document platform, a childcare app on both stores, an automated media site and a portfolio of Android tools, each delivered across front end, backend and release."
        />
        <div className="space-y-24 md:space-y-36">
          {projects.map((project, i) => (
            <Project key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
