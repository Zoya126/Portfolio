"use client"

import { useEffect, useRef, useState } from "react"

const projects = [
  {
    title: "Annotation System",
    description:
      "A full-stack annotation platform enabling 100+ users to upload and annotate files (PDF, TXT, CSV, JSON) with text highlighting, notes, and timestamps. Features secure backend APIs, user authentication with password + OTP via Nodemailer, and a structured SQLite database persisting 10,000+ records.",
    tech: ["React", "Node.js", "SQLite", "Nodemailer", "REST APIs"],
    highlights: [
      "90% reduction in unauthorized access incidents",
      "40% reduction in bug reports during internal testing",
    ],
  },
  {
    title: "TaskMaster Pro",
    description:
      "A full-stack project management system deployed with Docker for multi-environment compatibility. Integrated Jenkins CI/CD pipelines for automated testing and issue tracking. Features secure JWT + bcrypt authentication and role-based access control managing 1,000+ tasks for 50+ active users.",
    tech: ["Docker", "Jenkins", "JWT", "bcrypt", "Node.js", "REST APIs"],
    highlights: [
      "50+ active users with role-based access",
      "Automated CI/CD with Jenkins pipelines",
    ],
  },

  // 🧪 Nitrosamine Project
  {
    title: "Nitrosamine Prediction Platform",
    description:
      "An AI-assisted prediction platform built to analyze and estimate Nitrosamine impurity risks using scientific datasets and molecular inputs. Developed a scalable full-stack solution using Next.js and FastAPI, integrating AG Grid for enterprise-grade tabular visualization with advanced sorting, filtering, and custom cell rendering for complex research data.",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Python FastAPI",
      "AG Grid",
      "REST APIs",
    ],
    highlights: [
      "Handled large compound datasets with optimized API workflows",
      "Implemented AG Grid with virtualization and custom renderers",
    ],
  },

  // 🧩 Reusable Component Library
  {
    title: "Foundation UI Kit",
    description:
      "A reusable component library published to the NPM registry, designed as a foundational UI framework for internal organizational projects. Built modular, customizable components including dynamic tables, file download modules, and advanced cell renderers to accelerate development and maintain UI consistency across applications.",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Reusable Components",
      "NPM Package",
    ],
    highlights: [
      "Reduced repeated UI development across projects",
      "Plug-and-play component architecture for rapid customization",
    ],
  },
]

export function Projects() {
  const ref = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.1 }
    )

    if (ref.current) observer.observe(ref.current)

    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="projects"
      ref={ref}
      className={`mx-auto max-w-4xl px-6 py-24 md:py-32 transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <h2 className="flex items-center gap-3 text-2xl font-bold text-foreground md:text-3xl">
        <span className="font-mono text-lg text-primary md:text-xl">03.</span>
        Things I&apos;ve Built
        <span className="ml-3 hidden h-px flex-1 bg-border sm:block" />
      </h2>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.title}
            className="group relative flex flex-col rounded-lg border border-border bg-card p-6 transition-all duration-300 hover:border-primary/40 hover:-translate-y-1"
          >
            {/* Icons section (optional — uncomment if needed)
            <div className="flex items-center justify-between mb-6">
              <FolderOpen className="h-10 w-10 text-primary" />
              <ExternalLink className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-primary" />
            </div>
            */}

            <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
              {project.title}
            </h3>

            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
              {project.description}
            </p>

            <div className="mt-4 space-y-1">
              {project.highlights.map((h) => (
                <p
                  key={h}
                  className="flex items-center gap-2 text-xs text-primary font-mono"
                >
                  <span>&#10003;</span>
                  {h}
                </p>
              ))}
            </div>

            <ul className="mt-5 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <li
                  key={t}
                  className="rounded-full bg-primary/10 px-3 py-1 font-mono text-xs text-primary"
                >
                  {t}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
