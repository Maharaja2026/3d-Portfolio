import { motion } from "framer-motion";
import { experience, profile } from "../../data/portfolio";
import { ArrowDown, Download, GitHub, LinkedIn, Mail } from "../ui/Icons";

const EASE = [0.22, 1, 0.36, 1];

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: EASE },
});

function Line({ children, delay, className = "" }) {
  return (
    <span className="block overflow-hidden pb-[0.06em]">
      <motion.span
        className={`block ${className}`}
        initial={{ y: "105%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function Hero() {
  const latest = experience[0];

  return (
    <section
      id="top"
      data-section="hero"
      data-scene="hero"
      aria-labelledby="hero-title"
      className="relative lg:min-h-[100svh]"
    >
      <div aria-hidden className="grid-backdrop pointer-events-none absolute inset-0" />

      <div className="container-page relative z-[2] flex flex-col pb-14 pt-[calc(var(--header-h)+var(--scene-h)+0.5rem)] lg:min-h-[100svh] lg:justify-center lg:pb-28 lg:pt-[calc(var(--header-h)+2rem)]">
        <div className="max-w-[36rem] lg:w-[46%] lg:max-w-[40rem]">
          <motion.p className="eyebrow flex items-center gap-3" {...fadeUp(0.05)}>
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {profile.role}
            <span className="hidden sm:inline">· {profile.location}</span>
          </motion.p>

          <h1 id="hero-title" className="display mt-6 text-[clamp(3.1rem,7.4vw,6rem)]">
            <Line delay={0.1}>{profile.name}</Line>{" "}
            <Line delay={0.18} className="serif-accent text-accent">
              Full-stack
            </Line>{" "}
            <Line delay={0.26}>developer.</Line>
          </h1>

          <motion.p className="mt-7 max-w-[34rem] text-[1.06rem] leading-relaxed text-ink-2 md:text-[1.15rem]" {...fadeUp(0.45)}>
            I build web and mobile products end to end: responsive React and Next.js interfaces, Node.js, Spring Boot and
            FastAPI services, and AI features wired into real product workflows.
          </motion.p>

          <motion.div className="mt-9 flex flex-wrap items-center gap-3" {...fadeUp(0.55)}>
            <a href="#work" className="btn btn-primary">
              View my work <ArrowDown width={16} height={16} />
            </a>
            <a href={profile.resume} download className="btn btn-ghost">
              Download résumé <Download width={16} height={16} />
            </a>
          </motion.div>

          <motion.ul className="mt-8 flex items-center gap-2 text-ink-2" aria-label="Profiles" {...fadeUp(0.65)}>
            {[
              { href: profile.links.github, label: "GitHub", Icon: GitHub, external: true },
              { href: profile.links.linkedin, label: "LinkedIn", Icon: LinkedIn, external: true },
              { href: `mailto:${profile.email}`, label: "Email", Icon: Mail },
            ].map(({ href, label, Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-line transition-colors duration-300 hover:border-ink hover:text-ink"
                >
                  <Icon />
                </a>
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.dl
          className="mt-14 grid gap-6 border-t border-line pt-6 sm:grid-cols-2 lg:absolute lg:inset-x-[clamp(1.25rem,4vw,3rem)] lg:bottom-8 lg:mt-0 lg:grid-cols-[1fr_1fr_auto]"
          {...fadeUp(0.8)}
        >
          <div>
            <dt className="eyebrow">Latest role</dt>
            <dd className="mt-2 text-[0.95rem]">
              {latest.role} · {latest.company}
            </dd>
          </div>
          <div>
            <dt className="eyebrow">Focus</dt>
            <dd className="mt-2 text-[0.95rem]">Web apps · Mobile apps · APIs · AI integration</dd>
          </div>
          <div className="hidden items-end lg:flex">
            <a href="#about" className="eyebrow inline-flex items-center gap-2 hover:text-ink">
              Scroll <ArrowDown width={14} height={14} className="motion-safe:animate-bounce" />
            </a>
          </div>
        </motion.dl>
      </div>
    </section>
  );
}
