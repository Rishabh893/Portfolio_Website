"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ShaderAnimation } from "@/components/ui/shader-animation";
import { GlowCard } from "@/components/ui/spotlight-card";
import { Magnetic } from "@/components/ui/magnetic";
import {
  education,
  experiences,
  marqueeSkills,
  profile,
  projects,
  skillGroups,
  stats,
} from "../lib/portfolio";

gsap.registerPlugin(ScrollTrigger);

export function PortfolioPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [introComplete, setIntroComplete] = useState(false);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setIntroComplete(true);
    }, 2600);

    return () => window.clearTimeout(timeoutId);
  }, []);

  useLayoutEffect(() => {
    if (!introComplete) {
      return;
    }

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) {
      return;
    }

    const context = gsap.context(() => {
      gsap.from("[data-hero]", {
        y: 28,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.12,
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.from(element, {
          scrollTrigger: {
            trigger: element,
            start: "top 82%",
          },
          y: 44,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
        });
      });

      gsap.to("[data-track]", {
        xPercent: -18,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-horizontal]",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.7,
        },
      });
    }, rootRef);

    return () => context.revert();
  }, [introComplete]);

  if (!introComplete) {
    return (
      <main className="relative min-h-screen overflow-hidden bg-black">
        <ShaderAnimation />
        <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-5 text-center text-white">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.28em] text-cyan-100">
            Initializing portfolio
          </p>
          <h1 className="max-w-4xl text-5xl font-semibold leading-none sm:text-7xl">
            {profile.name}
          </h1>
        </div>
      </main>
    );
  }

  return (
    <main ref={rootRef} className="min-h-screen overflow-hidden bg-[#101214]">
      <nav className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-[#101214]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Magnetic>
            <a className="font-semibold text-white" href="#home">
              {profile.name}
            </a>
          </Magnetic>
          <div className="hidden items-center gap-6 text-sm text-zinc-300 sm:flex">
            <Magnetic>
              <a className="transition hover:text-white" href="#experience">
                Experience
              </a>
            </Magnetic>
            <Magnetic>
              <a className="transition hover:text-white" href="#projects">
                Projects
              </a>
            </Magnetic>
            <Magnetic>
              <a className="transition hover:text-white" href="#contact">
                Contact
              </a>
            </Magnetic>
          </div>
        </div>
      </nav>

      <section
        id="home"
        className="relative mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-5 pb-20 pt-28 md:grid-cols-[1.05fr_0.95fr]"
      >
        <div className="space-y-8">
          <p
            data-hero
            className="w-fit border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-sm font-medium text-cyan-100"
          >
            {profile.title}
          </p>
          <div className="space-y-5">
            <h1
              data-hero
              className="max-w-4xl text-5xl font-semibold leading-[1.02] text-white sm:text-7xl"
            >
              Building secure full-stack systems for real product workflows.
            </h1>
            <p
              data-hero
              className="max-w-2xl text-lg leading-8 text-zinc-300 sm:text-xl"
            >
              {profile.summary}
            </p>
          </div>
          <div data-hero className="flex flex-wrap gap-3">
            <Magnetic>
              <GlowCard
                customSize={true}
                glowColor="blue"
                className="inline-flex h-12 items-center justify-center bg-white text-zinc-950 text-sm font-semibold transition hover:bg-cyan-100 cursor-pointer"
                style={{
                  '--radius': '0',
                  '--border': '0',
                  '--backdrop': '#ffffff',
                  '--backup-border': 'transparent',
                } as React.CSSProperties}
              >
                <a
                  href="#projects"
                  className="flex h-full w-full items-center justify-center px-5"
                >
                  View work
                </a>
              </GlowCard>
            </Magnetic>
            <Magnetic>
              <GlowCard
                customSize={true}
                glowColor="purple"
                className="inline-flex h-12 items-center justify-center text-sm font-semibold text-white transition hover:text-white/80 cursor-pointer"
                style={{
                  '--radius': '0',
                  '--border': '1',
                  '--backdrop': 'transparent',
                  '--backup-border': 'rgba(255, 255, 255, 0.15)',
                } as React.CSSProperties}
              >
                <a
                  href="#contact"
                  className="flex h-full w-full items-center justify-center px-5"
                >
                  Get in touch
                </a>
              </GlowCard>
            </Magnetic>
          </div>
        </div>

        <div data-hero className="relative">
          <div className="portfolio-visual">
            <div className="profile-mark">RJ</div>
            <div className="signal-grid">
              {Array.from({ length: 24 }).map((_, index) => (
                <span key={index} />
              ))}
            </div>
            <div className="insight-panel">
              <span>Current focus</span>
              <strong>Secure APIs, auth flows, analytics, and AI tooling</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#e8f4f1] py-10 text-zinc-950">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 sm:grid-cols-3">
          {stats.map(([value, label]) => (
            <div data-reveal key={label}>
              <strong className="block text-4xl font-semibold">{value}</strong>
              <span className="text-sm font-medium text-zinc-600">{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section
        id="experience"
        className="mx-auto max-w-6xl px-5 py-24 text-white"
      >
        <div data-reveal className="mb-10 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-200">
            Experience
          </p>
          <h2 className="text-4xl font-semibold sm:text-5xl">
            Security-minded engineering across product systems.
          </h2>
        </div>

        <div className="space-y-5">
          {experiences.map((experience) => (
            <article
              data-reveal
              className="grid gap-8 border border-white/10 bg-white/[0.04] p-6 md:grid-cols-[0.7fr_1.3fr] md:p-8"
              key={experience.company}
            >
              <div>
                <div className="mb-5 flex h-14 w-14 items-center justify-center bg-[#59bfff] text-xl font-bold text-white">
                  {experience.mark}
                </div>
                <h3 className="text-2xl font-semibold">{experience.role}</h3>
                <p className="mt-2 text-zinc-300">{experience.company}</p>
                <p className="mt-1 text-sm text-zinc-400">
                  {experience.date} / {experience.location}
                </p>
              </div>
              <ul className="space-y-4 text-base leading-8 text-zinc-200">
                {experience.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section
        data-horizontal
        className="overflow-hidden bg-[#f4efe7] py-24 text-zinc-950"
      >
        <div className="mx-auto max-w-6xl px-5">
          <div
            data-reveal
            className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">
                Skills
              </p>
              <h2 className="max-w-2xl text-4xl font-semibold sm:text-5xl">
                A practical stack for secure full-stack development.
              </h2>
            </div>
          </div>
          <div data-track className="flex w-max gap-3 pb-2">
            {marqueeSkills
              .concat(marqueeSkills.slice(0, 8))
              .map((skill, index) => (
                <span
                  className="border border-zinc-950/10 bg-white px-5 py-4 text-sm font-semibold shadow-sm"
                  key={`${skill}-${index}`}
                >
                  {skill}
                </span>
              ))}
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {skillGroups.map((group) => (
              <div
                data-reveal
                className="border border-zinc-950/10 bg-white p-5"
                key={group.label}
              >
                <h3 className="mb-4 text-lg font-semibold">{group.label}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      className="bg-zinc-950 px-3 py-2 text-xs font-semibold text-white"
                      key={item}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-6xl px-5 py-24">
        <div data-reveal className="mb-10 max-w-2xl text-white">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-200">
            Projects
          </p>
          <h2 className="text-4xl font-semibold sm:text-5xl">
            Selected work.
          </h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <article
              data-reveal
              className="min-h-72 border border-white/10 bg-[#181b1f] p-6 text-white"
              key={project.title}
            >
              <p className="mb-8 text-sm font-semibold text-cyan-200">
                {project.tag}
              </p>
              <h3 className="mb-4 text-2xl font-semibold">{project.title}</h3>
              <p className="leading-7 text-zinc-300">{project.description}</p>
              <a
                className="mt-8 inline-flex text-sm font-semibold text-white underline underline-offset-4"
                href={project.href}
                rel="noreferrer"
                target="_blank"
              >
                View GitHub
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-24">
        <div
          data-reveal
          className="grid gap-8 border border-white/10 bg-white/[0.04] p-6 text-white md:grid-cols-[0.7fr_1.3fr] md:p-8"
        >
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-200">
              Education
            </p>
            <h2 className="text-3xl font-semibold">{education.school}</h2>
          </div>
          <div className="space-y-2 text-zinc-300">
            <p className="text-xl font-semibold text-white">
              {education.degree}
            </p>
            <p>{education.detail}</p>
            <p>
              {education.date} / {education.location}
            </p>
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="mx-auto grid max-w-6xl gap-8 px-5 pb-24 md:grid-cols-[1fr_0.8fr]"
      >
        <div data-reveal className="bg-[#d8f05f] p-8 text-zinc-950 md:p-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em]">
            Contact
          </p>
          <h2 className="max-w-2xl text-4xl font-semibold sm:text-5xl">
            Let&apos;s build secure, practical software.
          </h2>
        </div>
        <div
          data-reveal
          className="flex flex-col justify-between border border-white/10 p-8 text-white"
        >
          <p className="mb-8 leading-8 text-zinc-300">
            Reach out for software engineering roles, security-focused product
            work, or full-stack collaboration.
          </p>
          <div className="flex flex-wrap gap-3">
            <Magnetic>
              <GlowCard
                customSize={true}
                glowColor="green"
                className="contact-link cursor-pointer"
                style={{
                  '--radius': '0',
                  '--border': '1',
                  '--backdrop': 'transparent',
                  '--backup-border': 'rgba(255, 255, 255, 0.14)',
                  padding: 0,
                } as React.CSSProperties}
              >
                <a
                  className="flex h-full w-full items-center justify-center px-[18px]"
                  href={`mailto:${profile.email}`}
                >
                  Email
                </a>
              </GlowCard>
            </Magnetic>
            <Magnetic>
              <GlowCard
                customSize={true}
                glowColor="orange"
                className="contact-link cursor-pointer"
                style={{
                  '--radius': '0',
                  '--border': '1',
                  '--backdrop': 'transparent',
                  '--backup-border': 'rgba(255, 255, 255, 0.14)',
                  padding: 0,
                } as React.CSSProperties}
              >
                <a
                  className="flex h-full w-full items-center justify-center px-[18px]"
                  href={`tel:${profile.phone}`}
                >
                  Phone
                </a>
              </GlowCard>
            </Magnetic>
            <Magnetic>
              <GlowCard
                customSize={true}
                glowColor="blue"
                className="contact-link cursor-pointer"
                style={{
                  '--radius': '0',
                  '--border': '1',
                  '--backdrop': 'transparent',
                  '--backup-border': 'rgba(255, 255, 255, 0.14)',
                  padding: 0,
                } as React.CSSProperties}
              >
                <a
                  className="flex h-full w-full items-center justify-center px-[18px]"
                  href={profile.linkedin}
                  rel="noreferrer"
                  target="_blank"
                >
                  LinkedIn
                </a>
              </GlowCard>
            </Magnetic>
            <Magnetic>
              <GlowCard
                customSize={true}
                glowColor="purple"
                className="contact-link cursor-pointer"
                style={{
                  '--radius': '0',
                  '--border': '1',
                  '--backdrop': 'transparent',
                  '--backup-border': 'rgba(255, 255, 255, 0.14)',
                  padding: 0,
                } as React.CSSProperties}
              >
                <a
                  className="flex h-full w-full items-center justify-center px-[18px]"
                  href={profile.github}
                  rel="noreferrer"
                  target="_blank"
                >
                  GitHub
                </a>
              </GlowCard>
            </Magnetic>
          </div>
        </div>
      </section>
    </main>
  );
}
