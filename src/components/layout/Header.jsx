import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { navItems, profile } from "../../data/portfolio";
import { ArrowUpRight, Close, Download, GitHub, LinkedIn, MenuIcon } from "../ui/Icons";

export function Header({ activeId }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef(null);
  const firstLink = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => {
    setOpen(false);
    menuButton.current?.focus();
  };

  useEffect(() => {
    if (!open) return undefined;
    document.body.style.overflow = "hidden";
    firstLink.current?.focus();
    const onKey = (event) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 ${
        open ? "border-b border-transparent bg-paper" : scrolled ? "border-b border-line bg-paper" : "border-b border-transparent"
      }`}
    >
      <div className="container-page flex h-[var(--header-h)] items-center justify-between">
        <a href="#top" className="group flex items-center gap-3" aria-label={`${profile.name}, back to top`}>
          <span className="grid h-9 w-9 place-items-center rounded-full bg-ink font-mono text-[0.7rem] font-medium tracking-tight text-paper transition-colors duration-300 group-hover:bg-accent">
            MS
          </span>
          <span className="hidden text-[0.95rem] font-medium tracking-tight sm:block">{profile.name}</span>
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1 rounded-full border border-line bg-paper/70 p-1">
            {navItems.map((item) => {
              const active = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={active ? "true" : undefined}
                    className={`block rounded-full px-4 py-2 text-[0.88rem] transition-colors duration-300 ${
                      active ? "bg-ink text-paper" : "text-ink-2 hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href={profile.resume} download className="btn btn-ghost hidden h-10 px-5 text-[0.88rem] lg:inline-flex">
            Résumé
            <Download width={16} height={16} />
          </a>
          <button
            ref={menuButton}
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-line-strong bg-paper/80 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => (open ? close() : setOpen(true))}
          >
            {open ? <Close /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-x-0 bottom-0 top-[var(--header-h)] z-40 flex flex-col overflow-y-auto bg-paper lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <nav aria-label="Mobile" className="container-page flex flex-1 flex-col justify-between pb-10 pt-8">
              <ul className="border-t border-line">
                {navItems.map((item, i) => (
                  <motion.li
                    key={item.id}
                    className="border-b border-line"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 * i, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <a
                      ref={i === 0 ? firstLink : undefined}
                      href={`#${item.id}`}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline justify-between py-5 text-[2rem] font-semibold tracking-[-0.03em]"
                    >
                      {item.label}
                      <span className="font-mono text-xs font-normal text-muted">0{i + 1}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-10 flex flex-col gap-3">
                <a href={profile.resume} download className="btn btn-primary w-full">
                  Download résumé <Download width={16} height={16} />
                </a>
                <div className="grid grid-cols-2 gap-3">
                  <a href={profile.links.github} target="_blank" rel="noreferrer" className="btn btn-ghost">
                    <GitHub /> GitHub
                  </a>
                  <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost">
                    <LinkedIn /> LinkedIn
                  </a>
                </div>
                <a href={`mailto:${profile.email}`} className="mt-2 inline-flex items-center gap-2 text-sm text-muted">
                  {profile.email} <ArrowUpRight width={14} height={14} />
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
