"use client";

import { useEffect, useState } from "react";

const roles = ["Frontend Web Developer", "React & Next.js Engineer", "UI/UX Enthusiast"];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [display, setDisplay] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[index % roles.length];
    const speed = deleting ? 40 : 80;
    const doneTyping = display === current;
    const doneDeleting = deleting && display === "";

    const id = setTimeout(() => {
      if (doneTyping) {
        setTimeout(() => setDeleting(true), 900);
      } else if (deleting) {
        setDisplay(current.slice(0, display.length - 1));
      } else {
        setDisplay(current.slice(0, display.length + 1));
      }
    }, speed);

    if (doneDeleting) {
      setDeleting(false);
      setIndex((v) => (v + 1) % roles.length);
    }

    return () => clearTimeout(id);
  }, [display, deleting, index]);

  return (
    <section id="home" className="relative isolate">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/15 via-transparent to-transparent" />
      <div className="mx-auto max-w-6xl px-4 py-24 grid md:grid-cols-2 items-center gap-10">
        <div className="space-y-6">
          <p className="text-sm uppercase tracking-widest opacity-80">Hi, I’m</p>
          <h1 className="text-4xl md:text-6xl font-bold">Suma</h1>
          <h2 className="text-xl md:text-2xl opacity-90">
            
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-accent">
              {display}
            </span>
            <span className="inline-block w-1.5 h-6 align-middle bg-foreground ml-1 animate-pulse" />
          </h2>
          <p className="max-w-prose opacity-90">
            I craft beautiful, accessible, and performant web experiences using Next.js and Tailwind CSS.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#projects" className="px-5 py-2 rounded-full bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/25 hover:scale-[1.02] transition-transform">View Projects</a>
            <a href="#contact" className="px-5 py-2 rounded-full backdrop-blur bg-[var(--card)] border border-[var(--border)] hover:bg-white/20 dark:hover:bg-white/10 transition-colors">Hire Me</a>
            {/* <a href="/resume.pdf" className="px-5 py-2 rounded-full bg-accent text-white hover:brightness-110 transition-colors">Download Resume</a> */}
          </div>
        </div>
        <div className="relative">
          <div className="relative mx-auto w-56 h-56 md:w-72 md:h-72 rounded-3xl border border-white/20 overflow-hidden backdrop-blur bg-white/10 shadow-2xl">
            <img src="/window.svg" alt="Sindhu portrait" className="w-full h-full object-contain p-8" />
          </div>
          <div className="pointer-events-none absolute -top-6 -left-6 w-36 h-36 bg-fuchsia-500/30 blur-3xl rounded-full" />
          <div className="pointer-events-none absolute -bottom-8 -right-8 w-40 h-40 bg-sky-500/30 blur-3xl rounded-full" />
        </div>
      </div>
    </section>
  );
}

