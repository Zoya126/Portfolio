"use client"

import { useEffect, useRef, useState } from "react"

export function About() {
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
      id="about"
      ref={ref}
      className={`mx-auto max-w-4xl px-6 py-24 md:py-32 transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <h2 className="flex items-center gap-3 text-2xl font-bold text-foreground md:text-3xl">
        <span className="font-mono text-lg text-primary md:text-xl">01.</span>
        About Me
        <span className="ml-3 hidden h-px flex-1 bg-border sm:block" />
      </h2>

      <div className="mt-8 grid gap-10 md:grid-cols-3">
        <div className="md:col-span-2 space-y-4">
          <p className="leading-relaxed text-muted-foreground">
            Hello! I&apos;m Zoya, a passionate Full Stack Web Developer based in{" "}
            <span className="text-foreground">Hyderabad, India</span>. I enjoy
            building applications that live on the internet, whether that be
            enterprise biotech platforms, annotation systems, or anything in between.
          </p>
          <p className="leading-relaxed text-muted-foreground">
            I graduated with a{" "}
            <span className="text-foreground">
              BE in Computer Science from JSSATE, Bangalore (VTU)
            </span>{" "}
            with a CGPA of 7.5. My passion for web development led me to{" "}
            <span className="text-foreground">Aganitha Cognitive Solutions</span>,
            where I&apos;ve been engineering full-stack applications that handle
            terabyte-scale data, integrate cheminformatics tools, and deliver
            enterprise-grade solutions.
          </p>
          <p className="leading-relaxed text-muted-foreground">
            I thrive in agile environments and love working with modern technologies
            to solve complex problems. My focus is on writing clean, efficient code
            that scales.
          </p>
        </div>

        <div className="flex items-start justify-center md:justify-end">
          <div className="relative group">
            <div className="relative z-10 overflow-hidden rounded-md border-2 border-primary/30">
              <img
                src="/Zoya_1JS20CS190.jpg"
                alt="Zoya Haider"
                className="w-56 h-64 object-cover object-top grayscale-[30%] hover:grayscale-0 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply hover:opacity-0 transition-opacity duration-500" />
            </div>
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-md border-2 border-primary/30 transition-transform duration-300 group-hover:translate-x-3 group-hover:translate-y-3" />
          </div>
        </div>
      </div>
    </section>
  )
}
