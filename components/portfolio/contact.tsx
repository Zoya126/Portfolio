"use client"

import { useEffect, useRef, useState } from "react"
import { Mail, Phone } from "lucide-react"

export function Contact() {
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
      id="contact"
      ref={ref}
      className={`mx-auto max-w-2xl px-6 py-24 text-center md:py-32 transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <p className="font-mono text-sm text-primary">05. What&apos;s Next?</p>
      <h2 className="mt-4 text-3xl font-bold text-foreground md:text-5xl text-balance">
        Get In Touch
      </h2>
      <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-muted-foreground">
        I&apos;m currently looking for new opportunities and my inbox is always open.
        Whether you have a question or just want to say hi, I&apos;ll try my best to
        get back to you!
      </p>

      <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
        <a
          href="mailto:haiderzoya126@gmail.com"
          className="flex items-center gap-2 rounded border border-primary px-7 py-3 font-mono text-sm text-primary transition-all hover:bg-primary/10"
        >
          <Mail className="h-4 w-4" />
          Say Hello
        </a>
        <a
          href="tel:+918319098594"
          className="flex items-center gap-2 rounded bg-primary/10 px-7 py-3 font-mono text-sm text-primary transition-all hover:bg-primary/20"
        >
          <Phone className="h-4 w-4" />
          +91 8319098594
        </a>
      </div>
    </section>
  )
}
