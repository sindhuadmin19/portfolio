const demoProjects = [
  {
    title: "UI Components Library",
    description: "A reusable components kit with Tailwind and Radix primitives.",
    image: "/globe.svg",
    tech: ["Next.js", "Tailwind", "Radix"],
    live: "#",
    code: "#",
  },
  {
    title: "Portfolio Template",
    description: "Modern portfolio with glassmorphism, dark mode, and animations.",
    image: "/window.svg",
    tech: ["Next.js", "Framer Motion", "Tailwind"],
    live: "#",
    code: "#",
  },
  {
    title: "API Dashboard",
    description: "Real-time analytics dashboard with charts and filters.",
    image: "/file.svg",
    tech: ["Next.js", "Chart.js", "Tailwind"],
    live: "#",
    code: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-gradient-to-br from-white-900 via-white-800 to-white text-black">
      <div className="mx-auto max-w-6xl px-4">
        <h3 className="text-3xl font-bold mb-12 text-center">Projects</h3>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {demoProjects.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl p-6 border border-purple-400/30 bg-white/10 backdrop-blur-xl shadow-lg 
                          transition-all duration-300 hover:scale-105 hover:shadow-purple-500/40 hover:border-purple-500/60">
            
              {/* Inner Glass Card */}
              <div className="rounded-2xl overflow-hidden bg-white/10 backdrop-blur-xl shadow-lg transition-all duration-300 group-hover:scale-105">
                
                {/* Image / Preview */}
                <div className="h-40 flex items-center justify-center bg-gradient-to-br from-purple-400/20 to-purple-500/20">
                  <img src={p.image} alt={p.title} className="w-20 h-30 opacity-90 drop-shadow-[0_0_15px_rgba(168,85,247,0.6)]" />
                </div>

                {/* Content */}
                <div className="p-6 space-y-3">
                  <h4 className="font-semibold text-lg text-purple-500">{p.title}</h4>
                  <p className="opacity-90 text-sm text-black-200">{p.description}</p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2 py-0.5 rounded-full border border-purple-400/40 bg-white/5 text-black-400"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div className="pt-3 flex gap-3">
                    <a
                      href={p.live}
                      className="px-3 py-3 rounded-full text-sm font-medium bg-gradient-to-r from-purple-500 to-purple-500 text-white shadow-md hover:shadow-purple-500/40 transition"
                    >
                      View Live
                    </a>
                    <a
                      href={p.code}
                      className="px-3 py-3 rounded-full text-sm border border-purple-400/40 bg-white/5 text-black-200 hover:bg-purple-500/20 transition"
                    >
                      View Code
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
