export default function Footer() {
  return (
    <div className="border-t border-white/20 dark:border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm opacity-80">© {new Date().getFullYear()} Suma. All rights reserved.</p>
        <div className="flex items-center gap-4 text-sm">
          <a href="#home" className="hover:underline">Home</a>
          <a href="#projects" className="hover:underline">Projects</a>
          <a href="#contact" className="hover:underline">Contact</a>
          <div className="flex items-center gap-3 opacity-90">
            <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub">GitHub</a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">LinkedIn</a>
          </div>
        </div>
      </div>
    </div>
  );
}

