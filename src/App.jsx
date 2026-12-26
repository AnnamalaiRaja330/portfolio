import React from 'react';

const SKILLS = [
  { category: 'Frontend', items: ['React', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS', 'Vite'] },
  { category: 'Backend', items: ['Node.js', 'Express.js', 'Python', 'Flask', 'REST APIs'] },
  { category: 'Database & Tools', items: ['MongoDB Atlas', 'SQLite', 'SQL', 'Git', 'GitHub', 'Vercel', 'Render'] },
];

const PROJECTS = [
  {
    title: 'FitTrack — Daily Protein & Workout Tracker',
    desc: 'Full-stack MERN web app to track daily protein intake, calories, and gym workouts with one-tap quick-add meals and a MongoDB Atlas backend.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Vite'],
    live: 'https://fittrack-mern.vercel.app',
    github: 'https://github.com/AnnamalaiRaja330/fittrack-mern',
  },
  {
    title: 'Off-Campus Job & Interview Tracker',
    desc: 'Kanban-style web app for tracking off-campus software developer applications, interview rounds, and statuses.',
    tech: ['React', 'Node.js', 'MongoDB', 'Express'],
    live: '',
    github: 'https://github.com/AnnamalaiRaja330',
  },
  {
    title: 'ProteinTracker CLI (Python + SQLite)',
    desc: 'Lightweight command-line nutrition tracker built with Python OOPs and SQLite for logging daily protein goals.',
    tech: ['Python', 'SQLite', 'SQL'],
    live: '',
    github: 'https://github.com/AnnamalaiRaja330',
  },
];

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      {/* Navbar */}
      <nav className="sticky top-0 z-10 backdrop-blur bg-slate-950/80 border-b border-slate-800">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#top" className="text-lg font-bold text-cyan-400 tracking-wide">
            Annamalai<span className="text-slate-100">.dev</span>
          </a>
          <div className="flex gap-6 text-sm text-slate-300">
            <a href="#about" className="hover:text-cyan-400 transition">About</a>
            <a href="#skills" className="hover:text-cyan-400 transition">Skills</a>
            <a href="#projects" className="hover:text-cyan-400 transition">Projects</a>
            <a href="#contact" className="hover:text-cyan-400 transition">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header id="top" className="max-w-5xl mx-auto px-6 py-24 md:py-32">
        <p className="text-cyan-400 text-sm font-medium mb-3">Hi, I&apos;m</p>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white">
          S. P. Annamalai Raja
        </h1>
        <h2 className="text-xl md:text-2xl text-slate-400 mt-3 font-medium">
          Full Stack Developer (MERN &amp; Python) | Final-Year ECE Student
        </h2>
        <p className="text-slate-400 max-w-2xl mt-5 leading-relaxed">
          Based in Madurai, Tamil Nadu. I build practical full-stack web applications using React, Node.js,
          MongoDB, and Python — deployed live on Vercel and Render.
        </p>
        <div className="flex flex-wrap gap-4 mt-8">
          <a
            href="#projects"
            className="px-6 py-3 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold transition"
          >
            View Projects
          </a>
          <a
            href="https://github.com/AnnamalaiRaja330"
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3 rounded-lg border border-slate-700 hover:border-cyan-400 text-slate-200 font-semibold transition"
          >
            GitHub Profile
          </a>
        </div>
      </header>

      {/* About Section */}
      <section id="about" className="max-w-5xl mx-auto px-6 py-16 border-t border-slate-800/80">
        <h3 className="text-2xl font-bold text-white mb-4">About Me</h3>
        <p className="text-slate-400 max-w-3xl leading-relaxed">
          I&apos;m an 8th-semester Electronics and Communication Engineering student at Surya Engineering College, Erode,
          passionate about software development and building clean, useful web apps. I focus on the MERN stack
          and Python full-stack development, with hands-on experience deploying end-to-end applications.
        </p>
      </section>

      {/* Skills Section */}
      <section id="skills" className="max-w-5xl mx-auto px-6 py-16 border-t border-slate-800/80">
        <h3 className="text-2xl font-bold text-white mb-8">Tech Stack</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {SKILLS.map((group) => (
            <div key={group.category} className="p-6 rounded-xl bg-slate-900 border border-slate-800">
              <h4 className="text-cyan-400 font-semibold mb-4">{group.category}</h4>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 text-xs rounded-full bg-slate-800 text-slate-200 border border-slate-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="max-w-5xl mx-auto px-6 py-16 border-t border-slate-800/80">
        <h3 className="text-2xl font-bold text-white mb-8">Projects</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project) => (
            <div
              key={project.title}
              className="flex flex-col justify-between p-6 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-500/60 transition"
            >
              <div>
                <h4 className="text-lg font-bold text-white mb-2">{project.title}</h4>
                <p className="text-sm text-slate-400 leading-relaxed mb-4">{project.desc}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2.5 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex gap-4 text-sm font-medium">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="text-cyan-400 hover:underline"
                  >
                    Live Demo ↗
                  </a>
                )}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-300 hover:text-white hover:underline"
                >
                  GitHub ↗
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="max-w-5xl mx-auto px-6 py-16 border-t border-slate-800/80">
        <h3 className="text-2xl font-bold text-white mb-3">Get In Touch</h3>
        <p className="text-slate-400 mb-6">
          Open to entry-level Software Developer and Full Stack Developer opportunities.
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href="mailto:unoda-email@gmail.com"
            className="px-5 py-2.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm transition"
          >
            Email: annamalairaja330@gmail.com
          </a>
          <a
            href="https://www.linkedin.com/in/annamalai-raja-51b769293?utm_source=share_via&utm_content=profile&utm_medium=member_android"
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2.5 rounded-lg bg-slate-900 border border-slate-700 hover:border-cyan-400 text-sm transition"
          >
            LinkedIn Profile ↗
          </a>
          <a
            href="https://github.com/AnnamalaiRaja330"
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2.5 rounded-lg bg-slate-900 border border-slate-700 hover:border-cyan-400 text-sm transition"
          >
            GitHub: @AnnamalaiRaja330
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 py-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} S. P. Annamalai Raja · Built with React &amp; Tailwind CSS
      </footer>
    </div>
  );
}