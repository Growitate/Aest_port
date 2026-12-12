import { Fragment } from "react";
import Image from "next/image";
import { ArrowUpIcon, ArrowUpRightIcon } from "lucide-react";

/* ----------------------------- Data ----------------------------- */

interface SkillDiscipline {
  index: string;
  title: string;
  summary: string;
  skills: string[];
  accent: string;
}

interface PortfolioProject {
  index: string;
  title: string;
  category: string[];
  year: string;
  role: string;
  summary: string;
  stack: string[];
  href: string;
  image: {
    src: string;
    alt: string;
  };
}

const SKILL_DISCIPLINES: SkillDiscipline[] = [
  {
    index: "01",
    title: "Interface & Visual Systems",
    summary:
      "Editorial hierarchy, typographic rhythm, and modular component systems built to hold up across every screen size.",
    skills: ["Design Systems", "UI Architecture", "Typography", "Figma"],
    accent: "#f8dccb",
  },
  {
    index: "02",
    title: "Frontend Engineering",
    summary:
      "Fast, semantic React and Next.js interfaces written in strict TypeScript with clean, maintainable CSS.",
    skills: ["TypeScript", "React", "Next.js", "Tailwind CSS"],
    accent: "#d3e3d2",
  },
  {
    index: "03",
    title: "Creative Direction & Craft",
    summary:
      "Narrative pacing, layout composition, and restrained visual details that give digital products a clear voice.",
    skills: ["Art Direction", "Brand Identity", "Editorial Layout", "Prototyping"],
    accent: "#e2daf0",
  },
  {
    index: "04",
    title: "Full-Stack & Delivery",
    summary:
      "Practical backend integration, clean API design, and dependable deployment pipelines from prototype to production.",
    skills: ["Node.js", "REST APIs", "PostgreSQL", "Vercel"],
    accent: "#d3e6f1",
  },
];

const CORE_STACK = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "PostgreSQL",
  "Figma",
  "Git",
];

const SELECTED_PROJECTS: PortfolioProject[] = [
  {
    index: "01",
    title: "Monograph Journal",
    category: ["Editorial", "Web App"],
    year: "2026",
    role: "Design & Engineering",
    summary:
      "A calm long-form publishing platform designed around print proportions, margin notes, and distraction-free reading.",
    stack: ["Next.js", "TypeScript", "MDX"],
    href: "#contact",
    image: {
      src: "/projects/monograph-journal.webp",
      alt: "Open cream linen-bound journal with a vermilion bookmark ribbon beside a matte charcoal tablet on sunlit travertine stone",
    },
  },
  {
    index: "02",
    title: "Quiet Desk OS",
    category: ["Product Design", "Systems"],
    year: "2025",
    role: "Lead Frontend",
    summary:
      "A focused daily workspace combining notes, structured reading lists, and keyboard-first planning for independent makers.",
    stack: ["React", "Tailwind CSS", "Node.js"],
    href: "#contact",
    image: {
      src: "/projects/quiet-desk-os.webp",
      alt: "Minimalist charcoal laptop displaying a calm workspace on a pale oak desk against a muted sage limewash wall with a ceramic cup and brass lamp",
    },
  },
  {
    index: "03",
    title: "Fieldnotes Archive",
    category: ["Brand", "Interactive Index"],
    year: "2025",
    role: "Direction & Build",
    summary:
      "A searchable digital catalog of essays, sketches, and audio recordings structured like a numbered paperback series.",
    stack: ["Next.js", "PostgreSQL", "TypeScript"],
    href: "#contact",
    image: {
      src: "/projects/fieldnotes-archive.webp",
      alt: "Three numbered matte paperback field notebooks with vermilion index tabs arranged next to a brushed-aluminum pocket audio recorder on cream paper",
    },
  },
  {
    index: "04",
    title: "Cadence Calendar",
    category: ["Utility", "Interface"],
    year: "2024",
    role: "Design & Engineering",
    summary:
      "A minimal habit and milestone tracker built around visual weeks rather than noisy streaks and notifications.",
    stack: ["TypeScript", "React", "Tailwind CSS"],
    href: "#contact",
    image: {
      src: "/projects/cadence-calendar.webp",
      alt: "Minimalist ivory cotton paper weekly dot-grid calendar with a single vermilion circular marker resting on stone against a pale sky-blue plaster wall",
    },
  },
];

const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "Substack", href: "https://substack.com" },
  { label: "Goodreads", href: "https://goodreads.com" },
  { label: "X", href: "https://x.com" },
];

/* ----------------------------- Sections ----------------------------- */

export function PortfolioSections() {
  return (
    <div className="bg-[#f6f4f0] text-[#171412] font-sans">
      {/* 01 / MY SKILLS */}
      <section
        id="skills"
        aria-labelledby="skills-heading"
        className="scroll-mt-6 border-t border-[#171412]/15 py-20 sm:py-24 lg:py-28"
      >
        <div className="ea-section-wrap">
          <div className="grid grid-cols-1 gap-y-12 lg:grid-cols-12 lg:gap-x-10">
            {/* Editorial left column */}
            <div className="lg:col-span-4">
              <p className="mb-4 flex items-center gap-[0.65em] text-[11px] font-medium tracking-[0.2em] uppercase text-[#171412]">
                <span className="font-mono text-[#77716e]">01</span>
                <span aria-hidden className="text-[#ff4829]">
                  /
                </span>
                <span>My Skills</span>
              </p>

              <h2
                id="skills-heading"
                className="font-heading mb-6 flex flex-col text-[clamp(44px,6vw,78px)] leading-[0.88] font-black tracking-[-0.03em] uppercase"
              >
                <span className="text-[#ff4829]">My</span>
                <span className="text-[#171412]">Skills</span>
              </h2>

              <hr className="mb-6 h-[2px] w-[52px] border-0 bg-[#ff4829]" />

              <p className="max-w-[290px] text-[15px] leading-[1.6] font-light text-[#77716e]">
                A focused toolkit across interface design, frontend engineering,
                and editorial direction — built for calm, durable work.
              </p>

              <p className="mt-8 font-mono text-[11px] tracking-[0.18em] uppercase text-[#77716e]">
                04 Disciplines · 16 Core Capabilities
              </p>
            </div>

            {/* Right editorial skill ledger */}
            <div className="flex flex-col gap-6 lg:col-span-8">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {SKILL_DISCIPLINES.map((discipline) => (
                  <article
                    key={discipline.index}
                    className="flex flex-col justify-between rounded-[6px] border border-[#171412]/10 bg-[#fbf9f5] p-6 sm:p-7"
                  >
                    <div>
                      <div className="mb-5 flex items-center justify-between gap-4">
                        <span className="font-mono text-[12px] tracking-[0.18em] text-[#77716e]">
                          {discipline.index}
                        </span>
                        <span
                          aria-hidden
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: discipline.accent }}
                        />
                      </div>

                      <h3 className="mb-3 text-[20px] leading-[1.2] font-medium tracking-[-0.01em] text-[#171412]">
                        {discipline.title}
                      </h3>

                      <p className="text-[14.5px] leading-[1.6] font-light text-[#77716e]">
                        {discipline.summary}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-[#171412]/10 pt-4">
                      <p className="flex flex-wrap items-center gap-x-2 gap-y-1.5 font-mono text-[12px] text-[#171412]">
                        {discipline.skills.map((skill, idx) => (
                          <Fragment key={skill}>
                            {idx > 0 && (
                              <span aria-hidden className="text-[#ff4829]">
                                /
                              </span>
                            )}
                            <span>{skill}</span>
                          </Fragment>
                        ))}
                      </p>
                    </div>
                  </article>
                ))}
              </div>

              {/* Warm linen core stack bar echoing the book frame surface */}
              <div className="flex flex-col gap-3 rounded-[10px] bg-[#efe9df] px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#5c5652]">
                  Core Stack
                </span>
                <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[12px] text-[#171412]">
                  {CORE_STACK.map((item, idx) => (
                    <Fragment key={item}>
                      {idx > 0 && (
                        <span aria-hidden className="text-[#ff4829]">
                          ·
                        </span>
                      )}
                      <span>{item}</span>
                    </Fragment>
                  ))}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 / PROJECTS */}
      <section
        id="projects"
        aria-labelledby="projects-heading"
        className="scroll-mt-6 border-t border-[#171412]/12 py-20 sm:py-24 lg:py-28"
      >
        <div className="ea-section-wrap">
          {/* Section header */}
          <div className="mb-14 flex flex-col gap-8 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="mb-4 flex items-center gap-[0.65em] text-[11px] font-medium tracking-[0.2em] uppercase text-[#171412]">
                <span className="font-mono text-[#77716e]">02</span>
                <span aria-hidden className="text-[#ff4829]">
                  /
                </span>
                <span>Selected Work</span>
              </p>

              <h2
                id="projects-heading"
                className="font-heading flex flex-col text-[clamp(44px,6vw,78px)] leading-[0.88] font-black tracking-[-0.03em] uppercase sm:flex-row sm:gap-[0.22em]"
              >
                <span className="text-[#ff4829]">Selected</span>
                <span className="text-[#171412]">Projects</span>
              </h2>
            </div>

            <div className="max-w-[360px]">
              <hr className="mb-5 h-[2px] w-[52px] border-0 bg-[#ff4829]" />
              <p className="text-[15px] leading-[1.6] font-light text-[#77716e]">
                Four representative pieces balancing typography, structured
                information, and quiet technical craft.
              </p>
              <p className="mt-4 font-mono text-[11px] tracking-[0.18em] uppercase text-[#77716e]">
                Index 01 — 04
              </p>
            </div>
          </div>

          {/* 2-column magazine index grid */}
          <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
            {SELECTED_PROJECTS.map((project) => (
              <article key={project.index} className="flex flex-col">
                {/* Paper frame matching .ea-book-frame */}
                <div className="rounded-[10px] bg-[#efe9df] p-5 sm:p-7">
                  <div className="mb-4 flex items-center justify-between font-mono text-[11px] tracking-[0.16em] uppercase text-[#5c5652]">
                    <span>No. {project.index}</span>
                    <span>{project.year}</span>
                  </div>

                  <div className="relative aspect-[16/9] overflow-hidden rounded-[6px] border border-[#171412]/10 bg-[#f6f4f0]">
                    <Image
                      src={project.image.src}
                      alt={project.image.alt}
                      width={1280}
                      height={720}
                      sizes="(min-width: 1440px) 660px, (min-width: 768px) 46vw, 94vw"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                {/* Caption row echoing .ea-book-caption */}
                <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-[20px] leading-[1.2] font-medium tracking-[-0.01em] text-[#171412]">
                    {project.title}
                  </h3>

                  <p className="text-[13px] text-[#77716e]">
                    {project.category.map((tag, idx) => (
                      <Fragment key={tag}>
                        {idx > 0 && (
                          <span aria-hidden className="text-[#ff4829]">
                            {" / "}
                          </span>
                        )}
                        <span>{tag}</span>
                      </Fragment>
                    ))}
                  </p>
                </div>

                <p className="mt-3 text-[14.5px] leading-[1.6] font-light text-[#77716e]">
                  {project.summary}
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#171412]/10 pt-4">
                  <p className="font-mono text-[11.5px] text-[#5c5652]">
                    {project.role}
                    <span aria-hidden className="mx-2 text-[#ff4829]">
                      ·
                    </span>
                    {project.stack.join(", ")}
                  </p>

                  <a
                    href={project.href}
                    className="inline-flex items-center gap-1.5 text-[12px] font-semibold tracking-[0.12em] uppercase text-[#171412] underline decoration-[#171412]/30 underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#ff4829]"
                  >
                    <span>Inquire</span>
                    <ArrowUpRightIcon aria-hidden className="size-3.5 text-[#ff4829]" strokeWidth={2} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 03 & 04 / ABOUT + CONTACT COLOPHON */}
      <footer className="border-t border-[#171412]/12 py-20 sm:py-24">
        <div className="ea-section-wrap">
          <div className="grid grid-cols-1 gap-y-14 lg:grid-cols-12 lg:gap-x-10">
            <section id="about" aria-labelledby="about-heading" className="scroll-mt-6 lg:col-span-6">
              <p className="mb-4 flex items-center gap-[0.65em] text-[11px] font-medium tracking-[0.2em] uppercase text-[#171412]">
                <span className="font-mono text-[#77716e]">03</span>
                <span aria-hidden className="text-[#ff4829]">
                  /
                </span>
                <span>About</span>
              </p>

              <h2
                id="about-heading"
                className="mb-5 max-w-[440px] text-[26px] leading-[1.16] font-medium tracking-[-0.015em] text-[#171412]"
              >
                Thoughtful craft rooted in clarity, typography, and lasting
                structure.
              </h2>

              <hr className="mb-5 h-[2px] w-[52px] border-0 bg-[#ff4829]" />

              <p className="max-w-[460px] text-[15px] leading-[1.65] font-light text-[#77716e]">
                Working at the intersection of editorial design and software
                engineering — shaping interfaces, portfolios, and web tools that
                stay legible and composed long after launch.
              </p>
            </section>

            <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-6 lg:col-span-6">
              <p className="mb-4 flex items-center gap-[0.65em] text-[11px] font-medium tracking-[0.2em] uppercase text-[#171412]">
                <span className="font-mono text-[#77716e]">04</span>
                <span aria-hidden className="text-[#ff4829]">
                  /
                </span>
                <span>Contact</span>
              </p>

              <h2
                id="contact-heading"
                className="mb-5 text-[26px] leading-[1.16] font-medium tracking-[-0.015em] text-[#171412]"
              >
                Open for select collaborations and portfolio inquiries.
              </h2>

              <hr className="mb-5 h-[2px] w-[52px] border-0 bg-[#ff4829]" />

              <p className="font-mono text-[16px] text-[#171412]">
                <a
                  href="mailto:hello@eliasmonroe.com"
                  className="underline decoration-[#ff4829] decoration-2 underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#ff4829]"
                >
                  hello@eliasmonroe.com
                </a>
              </p>

              <p className="mt-5 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#77716e]">
                <span aria-hidden className="h-[7px] w-[7px] rounded-full bg-[#ff4829]" />
                <span>Available</span>
                <span aria-hidden className="text-[#ff4829]">
                  ·
                </span>
                <span className="text-[#171412]">Select Projects</span>
              </p>

              <ul aria-label="Footer social links" className="mt-5 flex flex-wrap items-center gap-2.5 text-[13.5px] text-[#171412]">
                {SOCIAL_LINKS.map((link, idx) => (
                  <Fragment key={link.label}>
                    {idx > 0 && (
                      <li aria-hidden className="text-[#ff4829]">
                        /
                      </li>
                    )}
                    <li>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="underline decoration-[#171412]/25 underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#ff4829]"
                      >
                        {link.label}
                      </a>
                    </li>
                  </Fragment>
                ))}
              </ul>
            </section>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-4 border-t border-[#171412]/12 pt-6 font-mono text-[11px] tracking-[0.16em] uppercase text-[#77716e] sm:grid-cols-3 sm:items-center">
            <p className="sm:justify-self-start">Elias Monroe — Portfolio</p>
            <p className="normal-case tracking-[0.06em] sm:justify-self-center">
              Built by{" "}
              <a
                href="https://growitate.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold tracking-[0.16em] uppercase text-[#171412] underline decoration-[#171412]/30 underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#ff4829]"
              >
                GROWITATE
              </a>
            </p>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 text-[#171412] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#ff4829] sm:justify-self-end"
            >
              <span>Back to top</span>
              <ArrowUpIcon aria-hidden className="size-3.5 text-[#ff4829]" strokeWidth={2} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default PortfolioSections;
