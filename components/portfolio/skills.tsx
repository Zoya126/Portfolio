"use client"

import { useEffect, useRef, useState } from "react"

const skillCategories = [
  {
    label: "Frontend",
    skills: [
      "JavaScript (ES6+)",
      "React.js",
      "Next.js",
      "TypeScript",
      "HTML5",
      "Tailwind CSS",
      "Responsive Design",
      "UI/UX Design",
    ],
  },
  {
    label: "Backend & Database",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "SQL",
      "MongoDB",
      "DBMS",
    ],
  },
  {
    label: "Tools & Platforms",
    skills: ["Git", "GitHub", "Docker", "Linux", "Jenkins", "Ag-Grid"],
  },
]

export function Skills() {
  const ref = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="skills"
      ref={ref}
      className={`mx-auto max-w-4xl px-6 py-24 md:py-32 transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <h2 className="flex items-center gap-3 text-2xl font-bold text-foreground md:text-3xl">
        <span className="font-mono text-lg text-primary md:text-xl">04.</span>
        Skills & Technologies
        <span className="ml-3 hidden h-px flex-1 bg-border sm:block" />
      </h2>

      <div className="mt-10 grid gap-8 md:grid-cols-3">
        {skillCategories.map((cat) => (
          <div key={cat.label} className="rounded-lg border border-border bg-card p-6">
            <h3 className="mb-4 font-mono text-sm font-semibold text-primary tracking-wide">
              {cat.label}
            </h3>
            <ul className="space-y-2">
              {cat.skills.map((skill) => (
                <li
                  key={skill}
                  className="flex items-center gap-2 text-sm text-muted-foreground"
                >
                  <span className="text-primary">
                    <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
                  </span>
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
