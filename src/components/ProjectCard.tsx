import type { Project } from "./sections/Projects";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export type ProjectType =
  | "Frontend"
  | "Backend"
  | "Full Stack"
  | "Mobile"
  | "AI / ML"

interface ProjectCardProps {
  project: Project;
  className?: string;
}

const CheckIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="mt-0.5 size-4 shrink-0 text-primary"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

const ArrowIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="size-4 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
  </svg>
);

function SplitTitle({ text }: { text: string }) {
  return (
    <h3
      aria-label={text}
      className="text-2xl font-semibold tracking-tight text-card-foreground"
    >
      {text.split(" ").map((word, w) => (
        <span
          key={w}
          aria-hidden
          className="mr-[0.25em] inline-block overflow-hidden pb-[0.15em] align-bottom"
        >
          {[...word].map((char, c) => (
            <span
              key={c}
              className="pc-char inline-block will-change-transform"
            >
              {char}
            </span>
          ))}
        </span>
      ))}
    </h3>
  );
}

/* ------------------------------------------------------------------ *
 * Card
 * ------------------------------------------------------------------ */
export function ProjectCard({ project, className = "" }: ProjectCardProps) {
  const { name, description, url, codeUrl, techs, keyFeatures, type, image } =
    project;

  const scopeRef = useRef<HTMLDivElement>(null); // entrance animation target + selector scope
  const tiltRef = useRef<HTMLElement>(null); // the card itself (3D tilt)
  const glowRef = useRef<HTMLDivElement>(null); // cursor-following light
  const mediaRef = useRef<HTMLDivElement>(null); // image wrapper (clip reveal)
  const imgRef = useRef<HTMLDivElement>(null); // image itself (zoom / parallax)

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      /* 1. Scroll-in timeline. Only runs when the user hasn't asked for reduced
       *    motion, so by default everything is simply visible. */
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: {
            trigger: scopeRef.current,
            start: "top 85%",
            once: true,
          },
        });

        tl.from(scopeRef.current, { y: 60, opacity: 0, duration: 0.9 })
          .from(
            mediaRef.current,
            {
              clipPath: "inset(0 0 100% 0)",
              duration: 1.1,
              ease: "power4.inOut",
            },
            "-=0.5",
          )
          .from(imgRef.current, { scale: 1.4, duration: 1.4 }, "<")
          .from(".pc-badge", { y: -12, opacity: 0, duration: 0.5 }, "-=0.7")
          .from(
            ".pc-char",
            { yPercent: 110, stagger: 0.025, duration: 0.7 },
            "-=0.6",
          )
          .from(".pc-desc", { y: 16, opacity: 0, duration: 0.6 }, "-=0.5")
          .from(
            ".pc-feature",
            { x: -16, opacity: 0, stagger: 0.08, duration: 0.5 },
            "-=0.3",
          )
          .from(
            ".pc-tech",
            {
              scale: 0.6,
              opacity: 0,
              stagger: 0.04,
              duration: 0.4,
              ease: "back.out(2)",
            },
            "-=0.3",
          )
          .from(
            ".pc-action",
            { y: 14, opacity: 0, stagger: 0.1, duration: 0.5 },
            "-=0.2",
          );
      });

      /* 2. Hover: 3D tilt, cursor glow, image zoom + parallax.
       *    Only for mouse-like pointers (no sticky hover on touch screens). */
      mm.add(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          const card = tiltRef.current;
          const glow = glowRef.current;
          const img = imgRef.current;
          if (!card || !glow || !img) return;

          gsap.set(card, { transformPerspective: 900 });
          gsap.set(glow, { xPercent: -50, yPercent: -50, opacity: 0 });

          // quickTo reuses one tween per property, which is much cheaper than gsap.to() on every pointermove.
          const rotX = gsap.quickTo(card, "rotationX", {
            duration: 0.5,
            ease: "power3.out",
          });
          const rotY = gsap.quickTo(card, "rotationY", {
            duration: 0.5,
            ease: "power3.out",
          });
          const glowX = gsap.quickTo(glow, "x", {
            duration: 0.4,
            ease: "power3.out",
          });
          const glowY = gsap.quickTo(glow, "y", {
            duration: 0.4,
            ease: "power3.out",
          });
          const imgX = gsap.quickTo(img, "x", {
            duration: 0.6,
            ease: "power3.out",
          });
          const imgY = gsap.quickTo(img, "y", {
            duration: 0.6,
            ease: "power3.out",
          });

          const onMove = (e: PointerEvent) => {
            const r = card.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width; // 0 → 1
            const py = (e.clientY - r.top) / r.height;
            rotY((px - 0.5) * 10);
            rotX((0.5 - py) * 10);
            glowX(e.clientX - r.left);
            glowY(e.clientY - r.top);
            imgX((0.5 - px) * 14);
            imgY((0.5 - py) * 14);
          };
          const onEnter = () => {
            gsap.to(glow, { opacity: 1, duration: 0.3 });
            gsap.to(img, {
              scale: 1.1,
              duration: 0.6,
              ease: "power3.out",
              overwrite: "auto",
            });
          };
          const onLeave = () => {
            rotX(0);
            rotY(0);
            imgX(0);
            imgY(0);
            gsap.to(glow, { opacity: 0, duration: 0.4 });
            gsap.to(img, {
              scale: 1,
              duration: 0.6,
              ease: "power3.out",
              overwrite: "auto",
            });
          };

          card.addEventListener("pointermove", onMove);
          card.addEventListener("pointerenter", onEnter);
          card.addEventListener("pointerleave", onLeave);
          return () => {
            card.removeEventListener("pointermove", onMove);
            card.removeEventListener("pointerenter", onEnter);
            card.removeEventListener("pointerleave", onLeave);
          };
        },
      );

      return () => mm.revert();
    },
    { scope: scopeRef },
  );

  return (
    // Outer wrapper runs the entrance; inner <article> runs the tilt. They need to be
    // separate elements because both animate `transform` and would otherwise fight.
    <div ref={scopeRef} className={`w-full max-w-md ${className}`}>
      <article
        ref={tiltRef}
        className="relative overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-lg shadow-black/5"
      >
        {/* Project image */}
        <div
          ref={mediaRef}
          className="relative aspect-16/10 overflow-hidden bg-muted"
        >
          <div ref={imgRef} className="absolute inset-0 will-change-transform">
            {image ? (
              <img
                src={image}
                alt={`${name} screenshot`}
                loading="lazy"
                onLoad={() => ScrollTrigger.refresh()}
                className="size-full object-cover"
              />
            ) : (
              <div className="size-full bg-linear-to-br from-primary/40 via-accent/40 to-secondary" />
            )}
          </div>
          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-card/60 via-transparent to-transparent" />
          <span className="pc-badge absolute left-3 top-3 rounded-full border border-border bg-background/80 px-3 py-1 text-xs font-medium text-foreground backdrop-blur">
            {type}
          </span>
        </div>

        {/* Body */}
        <div className="space-y-5 p-6">
          <SplitTitle text={name} />

          <p className="pc-desc text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>

          <div>
            <h4 className="mb-2 text-xs font-medium uppercase tracking-widest text-muted-foreground">
              Key features
            </h4>
            <ul className="space-y-2">
              {keyFeatures.map((f) => (
                <li key={f} className="pc-feature flex gap-2 text-sm">
                  <CheckIcon />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-2 text-xs font-medium uppercase tracking-widest text-muted-foreground">
              Tech stack
            </h4>
            <ul className="flex flex-wrap gap-2">
              {techs.map((t) => (
                <li
                  key={t}
                  className="pc-tech rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex gap-3 pt-1">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="pc-action  group/btn inline-flex flex-1
               items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 
               text-sm font-medium text-primary-foreground transition-colors hover:opacity-90 
               focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring 
               focus-visible:ring-offset-2 focus-visible:ring-offset-card"
            >
              Live site <ArrowIcon />
            </a>
            <a
              href={codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pc-action group/btn inline-flex flex-1 items-center justify-center gap-2 rounded-lg 
              border border-border px-4 py-2.5 text-sm font-medium transition-colors 
              hover:bg-accent hover:text-accent-foreground focus-visible:outline-none 
              focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 
              focus-visible:ring-offset-card"
            >
              <GithubIcon /> Code
            </a>
          </div>
        </div>

        {/* Cursor-following glow (decorative, hidden until hover) */}
        <div
          ref={glowRef}
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 z-20 size-72 rounded-full bg-primary/15 opacity-0 blur-3xl"
        />
      </article>
    </div>
  );
}
