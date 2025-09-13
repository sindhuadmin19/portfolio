export default function About() {
  return (
    <section id="about" className="py-24 bg-gradient-to-br from-white-800 via-white-300 to-white text-black">
      <div className="mx-auto max-w-6xl px-4 grid md:grid-cols-3 gap-10">
        
        {/* Left Column */}
        <div>
          <h3 className="text-3xl font-bold mb-4">About Me</h3>
          <p className="opacity-90 leading-relaxed">
            I’m Suma, a frontend developer focused on building responsive, accessible, 
            and delightful user interfaces. I love turning complex ideas into simple, elegant UI.
          </p>
        </div>

        {/* Right Column (Glass Cards) */}
        <div className="md:col-span-2 grid sm:grid-cols-2 gap-6">
          
          {/* Skills Card */}
          <div className="rounded-2xl p-6 border border-purple-400/30 bg-white/10 backdrop-blur-xl shadow-lg 
                          transition-all duration-300 hover:scale-105 hover:shadow-purple-500/40 hover:border-purple-400/60">
            <h4 className="font-semibold text-xl mb-3 text-purple-400">Skills & Expertise</h4>
            <ul className="list-disc list-inside opacity-90 space-y-2 text-black-200">
              <li>Next.js, React, Tailwind CSS</li>
              <li>Component-driven architecture, Design systems</li>
              <li>Responsive, accessibility-first design</li>
            </ul>
          </div>

          {/* Goals Card */}
          <div className="rounded-2xl p-6 border border-purple-400/30 bg-white/10 backdrop-blur-xl shadow-lg 
                          transition-all duration-300 hover:scale-105 hover:shadow-purple-500/40 hover:border-purple-400/60">
            <h4 className="font-semibold text-xl mb-3 text-purple-400">Goals</h4>
            <p className="opacity-90 text-black-300 leading-relaxed">
              Grow as a product-focused frontend engineer and craft polished experiences.
            </p>
          </div>

          {/* Personal Card */}
          <div className="rounded-2xl p-6 border border-purple-400/30 bg-white/10 backdrop-blur-xl shadow-lg 
                          transition-all duration-300 hover:scale-105 hover:shadow-purple-500/40 hover:border-purple-400/60">
            <h4 className="font-semibold text-xl mb-3 text-purple-400">Personal</h4>
            <p className="opacity-90 text-black-300 leading-relaxed">
              Coffee, art, travel, and learning new UI animation techniques.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
