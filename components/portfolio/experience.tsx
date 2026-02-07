"use client"

import { useState, useEffect, useRef } from "react"

const experiences = [
  {
    title: "Full Stack Web Developer",
    company: "Aganitha Cognitive Solutions",
    location: "Hyderabad",
    period: "Aug 2025 — Present",
    points: [
      "Engineered robust full-stack applications using Next.js and React.js, integrating backend systems that managed and queried large-scale structured databases (2TB+) with optimized SQL queries for rapid molecule retrieval and similarity matching.",
      "Integrated advanced cheminformatics tools including RDKit for molecular analysis and data visualization, supporting enterprise biotech clients with 95% accuracy in similarity matching and machine learning algorithms.",
      "Built and integrated 5+ scalable Next.js apps with backend CLI tools, enabling seamless UI rendering of 2TB+ data using Ag-Grid and implementing job scheduling to optimize performance.",
      "Debugged production issues involving SQL joins, CORS-related API failures, and inconsistent DB schema mappings, resulting in a 35% improvement in data consistency and backend reliability.",
      "Followed agile development methodologies, used Git, modular code architecture, and responsive UI/UX design ensuring cross-browser compatibility, improving deployment speed by 25%.",
    ],
  },
  {
    title: "Web Developer Intern",
    company: "Aganitha Cognitive Solutions",
    location: "Hyderabad",
    period: "Feb 2025 — Jul 2025",
    points: [
      "Developed a web-based tool to predict the true density of compounds/SMILES for Active Pharmaceutical Ingredients (APIs), streamlining pharmaceutical research workflows.",
      "Implemented multiple input modes (single SMILES, batch SMILES, CSV upload) and handled Base64 image rendering in results tables using custom cell renderers, enhancing usability and data visualization.",
      "Integrated Next.js frontend with Python backend via API calls, enabling execution of scientific scripts and real-time density prediction results.",
    ],
  },
]

export function Experience() {
  const [activeTab, setActiveTab] = useState(0)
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

  const active = experiences[activeTab]

  return (
    <section
      id="experience"
      ref={ref}
      className={`mx-auto max-w-4xl px-6 py-24 md:py-32 transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <h2 className="flex items-center gap-3 text-2xl font-bold text-foreground md:text-3xl">
        <span className="font-mono text-lg text-primary md:text-xl">02.</span>
        Where I&apos;ve Worked
        <span className="ml-3 hidden h-px flex-1 bg-border sm:block" />
      </h2>

      <div className="mt-10 flex flex-col gap-6 md:flex-row md:gap-10">
        {/* Tabs */}
        <div className="flex md:flex-col overflow-x-auto border-b md:border-b-0 md:border-l border-border">
          {experiences.map((exp, i) => (
            <button
              key={exp.period}
              type="button"
              onClick={() => setActiveTab(i)}
              className={`whitespace-nowrap px-5 py-3 text-left font-mono text-xs transition-colors md:text-sm ${
                activeTab === i
                  ? "text-primary border-b-2 md:border-b-0 md:border-l-2 border-primary bg-primary/5"
                  : "text-muted-foreground hover:text-primary hover:bg-primary/5 border-b-2 md:border-b-0 md:border-l-2 border-transparent"
              }`}
            >
              {exp.company.split(",")[0]}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-foreground md:text-xl">
            {active.title}{" "}
            <span className="text-primary">@ {active.company}</span>
          </h3>
          <p className="mt-1 font-mono text-xs text-muted-foreground">
            {active.period} &middot; {active.location}
          </p>
          <ul className="mt-5 space-y-3">
            {active.points.map((point) => (
              <li key={point.slice(0, 40)} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                <span className="mt-1.5 text-primary shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
