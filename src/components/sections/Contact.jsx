import { useEffect, useState } from "react";
import { profile } from "../../data/portfolio";
import { ArrowUpRight, Check, Copy, Download, GitHub, LinkedIn } from "../ui/Icons";
import { Reveal } from "../ui/Reveal";

function CopyEmail() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <button type="button" onClick={copy} className="btn btn-ghost-dark h-11 px-5 text-[0.9rem]">
      {copied ? <Check width={16} height={16} /> : <Copy width={16} height={16} />}
      <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
    </button>
  );
}

export function Contact() {
  return (
    <section
      id="contact"
      data-section="contact"
      data-scene="contact"
      aria-labelledby="contact-title"
      className="relative overflow-hidden bg-ink pt-[var(--section-y)] text-paper"
    >
      <div aria-hidden className="grid-backdrop-dark pointer-events-none absolute inset-0" />
      <div className="container-page relative z-[2]">
        <div className="lg:w-[62%]">
          <Reveal className="flex items-center gap-4">
            <span className="eyebrow text-paper/60">06</span>
            <span className="h-px w-10 bg-paper/25" aria-hidden />
            <span className="eyebrow text-paper/60">Contact</span>
          </Reveal>
          <Reveal as="h2" id="contact-title" delay={0.05} className="display mt-6 text-[clamp(2.75rem,7vw,5.75rem)]">
            Have a role or a product in mind?{" "}
            <span className="serif-accent text-accent-bright">Let&rsquo;s talk.</span>
          </Reveal>
          <Reveal as="p" delay={0.1} className="mt-7 max-w-[46ch] text-[1.08rem] leading-relaxed text-paper/70">
            I&rsquo;m interested in full-stack roles and product work across web, mobile and AI-powered applications. The
            fastest way to reach me is email.
          </Reveal>

          <Reveal delay={0.15} className="mt-12">
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex max-w-full items-center gap-3 text-[clamp(1.1rem,4.4vw,2.6rem)] font-medium tracking-[-0.03em] [overflow-wrap:anywhere]"
            >
              <span className="link-underline pb-1">{profile.email}</span>
              <ArrowUpRight
                width={28}
                height={28}
                className="shrink-0 text-accent-bright transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>
          </Reveal>

          <Reveal delay={0.2} className="mt-10 flex flex-wrap gap-3">
            <a href={`mailto:${profile.email}`} className="btn btn-light h-11 px-5 text-[0.9rem]">
              Email me <ArrowUpRight width={16} height={16} />
            </a>
            <CopyEmail />
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost-dark h-11 px-5 text-[0.9rem]">
              <LinkedIn width={16} height={16} /> LinkedIn
            </a>
            <a href={profile.links.github} target="_blank" rel="noreferrer" className="btn btn-ghost-dark h-11 px-5 text-[0.9rem]">
              <GitHub width={16} height={16} /> GitHub
            </a>
            <a href={profile.resume} download className="btn btn-ghost-dark h-11 px-5 text-[0.9rem]">
              <Download width={16} height={16} /> Résumé
            </a>
          </Reveal>

          <Reveal delay={0.25} className="mt-14 grid gap-6 border-t border-line-dark pt-6 sm:grid-cols-2">
            <div>
              <p className="eyebrow text-paper/50">Based in</p>
              <p className="mt-2 text-[0.95rem]">{profile.location}</p>
            </div>
            <div>
              <p className="eyebrow text-paper/50">Time zone</p>
              <p className="mt-2 text-[0.95rem]">{profile.timezone}</p>
            </div>
          </Reveal>
        </div>
      </div>
      <Footer />
    </section>
  );
}

function Footer() {
  return (
    <footer className="container-page relative z-[2] mt-[var(--section-y)] flex flex-col gap-4 border-t border-line-dark py-8 text-[0.85rem] text-paper/55 sm:flex-row sm:items-center sm:justify-between">
      <p>
        © {new Date().getFullYear()} {profile.name}. Built with React, Three.js and React Three Fiber.
      </p>
      <a href="#top" className="inline-flex items-center gap-2 hover:text-paper">
        Back to top
      </a>
    </footer>
  );
}
