"use client"

import { useEffect, useState } from "react"

export function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="relative flex min-h-screen flex-col justify-center px-6 md:px-12 lg:px-24 xl:px-32 pt-20">
      <div className={`max-w-3xl transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
        <p className="mb-5 font-mono text-sm text-primary md:text-base">
          Hi, my name is
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl text-balance">
          Zoya Haider.
        </h1>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-muted-foreground sm:text-4xl md:text-5xl lg:text-6xl text-balance">
          I build things for the web.
        </h2>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
          I&apos;m a{" "}
          <span className="text-primary">Full Stack Web Developer</span>{" "}
          specializing in building robust, scalable web applications. Currently, I&apos;m
          focused on engineering full-stack solutions at{" "}
          <a
            href="#experience"
            className="text-primary hover:underline underline-offset-4"
          >
            Aganitha Cognitive Solutions
          </a>
          , working with large-scale data and cutting-edge biotech tools.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded border border-primary px-7 py-3 font-mono text-sm text-primary transition-all hover:bg-primary/10"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="rounded bg-primary/10 px-7 py-3 font-mono text-sm text-primary transition-all hover:bg-primary/20"
          >
            Get In Touch
          </a>
        </div>
      </div>
    </section>
  )
}
