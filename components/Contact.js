export default function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-6xl px-4 grid md:grid-cols-2 gap-10">
        <div>
          <h3 className="text-2xl font-semibold mb-2">Get in touch</h3>
          <p className="opacity-90 mb-4">I’m open to internships, freelance projects, and collaboration.</p>
          <ul className="space-y-2 text-sm opacity-90">
            <li>Email: <a className="underline" href="mailto:sindhu@example.com">suma@example.com</a></li>
            <li>Phone: +91 99999 99999</li>
            <li>Location: Hyderabad, India</li>
            <li className="flex gap-4 pt-2">
              <a href="https://github.com/" target="_blank" rel="noreferrer">GitHub</a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn</a>
              <a href="https://twitter.com/" target="_blank" rel="noreferrer">Twitter</a>
            </li>
          </ul>
        </div>
        <form className="rounded-2xl p-6 border border-[var(--border)] backdrop-blur bg-[var(--card)] grid gap-4">
          <div>
            <label className="block text-sm mb-1">Name</label>
            <input type="text" className="w-full rounded-md px-3 py-2 bg-white/10 border border-[var(--border)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]" placeholder="Your name" />
          </div>
          <div>
            <label className="block text-sm mb-1">Email</label>
            <input type="email" className="w-full rounded-md px-3 py-2 bg-white/10 border border-[var(--border)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]" placeholder="you@example.com" />
          </div>
          <div>
            <label className="block text-sm mb-1">Message</label>
            <textarea className="w-full rounded-md px-3 py-2 bg-white/10 border border-[var(--border)] min-h-32 focus:outline-none focus:ring-2 focus:ring-[var(--ring)]" placeholder="Write your message..." />
          </div>
          <button type="submit" className="justify-self-start px-5 py-2 rounded-full bg-gradient-to-r from-primary to-secondary text-white">Send Message</button>
        </form>
      </div>
    </section>
  );
}

