"use client"

import { Github, Linkedin } from "lucide-react"

export function SocialSidebar() {
  return (
    <>
      {/* Left: social icons */}
      <div className="fixed bottom-0 left-6 z-40 hidden flex-col items-center gap-5 xl:left-10 lg:flex">
        <a
          href="https://github.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="text-muted-foreground transition-colors hover:text-primary hover:-translate-y-1 duration-200"
        >
          <Github className="h-5 w-5" />
        </a>
        <a
          href="https://linkedin.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="text-muted-foreground transition-colors hover:text-primary hover:-translate-y-1 duration-200"
        >
          <Linkedin className="h-5 w-5" />
        </a>
        <div className="mt-2 h-24 w-px bg-muted-foreground" />
      </div>

      {/* Right: email */}
      <div className="fixed bottom-0 right-6 z-40 hidden flex-col items-center gap-5 xl:right-10 lg:flex">
        <a
          href="mailto:haiderzoya126@gmail.com"
          className="font-mono text-xs tracking-widest text-muted-foreground transition-colors hover:text-primary hover:-translate-y-1 duration-200"
          style={{ writingMode: "vertical-rl" }}
        >
          haiderzoya126@gmail.com
        </a>
        <div className="mt-2 h-24 w-px bg-muted-foreground" />
      </div>
    </>
  )
}
