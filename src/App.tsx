
import { useState } from 'react'
import { motion } from 'framer-motion'

import {
  Mail,
  ArrowUpRight,
  Code2,
  Sparkles,
  Menu,
  X,
  Terminal,
  Layers,
  Globe,
  GraduationCap,
  ExternalLink,
} from 'lucide-react'

const socials = [
  { label: 'GH', name: 'GitHub', href: 'https://github.com/rexx-7' },
  { label: 'in', name: 'LinkedIn', href: 'https://linkedin.com/in/BhaumikKurrey' },
  { label: '𝕏', name: 'X', href: 'https://x.com/@BhaumikKurrey' },
  { label: 'IG', name: 'Instagram', href: 'https://instagram.com/_.rex7._' },
]

const skills = [
  'JavaScript',
  'TypeScript',
  'React',
  'React Native',
  'Expo',
  'HTML',
  'CSS',
  'Python',
  'C',
  'C++',
  'Git',
  'GitHub',
]

const projects = [
  {
    number: '01',
    name: 'FitTrack AI',
    category: 'Fitness & Health Technology',
    description:
      'A fitness tracking application focused on workout planning, nutrition tracking, progress monitoring, and personalized fitness experiences.',
    tags: ['React Native', 'Expo', 'TypeScript', 'AI'],
    link: 'https://fittrack-site.vercel.app/',
    accent: 'lime',
  },
  {
    number: '02',
    name: 'Moodify',
    category: 'Music & Entertainment',
    description:
      'A music discovery and streaming experience designed around finding music that matches your mood, with song information and lyrics.',
    tags: ['React', 'TypeScript', 'API', 'Music'],
    link: 'https://moodify-site-chi.vercel.app/',
    accent: 'purple',
  },
]

const certifications = [
  'Tata GenAI Powered Data Analytics',
  'Tata Data Visualisation',
  'Deloitte Technology',
  'Deloitte Data Analytics',
  'Quantium Data Analytics',
  'Kalinga Web Development Program',
]

function SectionTitle({
  number,
  title,
  subtitle,
}: {
  number: string
  title: string
  subtitle: string
}) {
  return (
    <div className="mb-12">
      <div className="mb-3 flex items-center gap-3 text-sm font-mono text-[#A3E635]">
        <span>{number}</span>
        <span className="h-px w-10 bg-[#A3E635]/50" />
        <span className="text-gray-500">{subtitle}</span>
      </div>
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
        {title}
        <span className="text-[#A3E635]">.</span>
      </h2>
    </div>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Journey', href: '#journey' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <main className="overflow-hidden bg-[#0B0D12] text-white">
      {/* NAVBAR */}
      <header className="fixed left-0 top-0 z-50 w-full border-b border-white/[0.06] bg-[#0B0D12]/85 backdrop-blur-xl">
        <div className="section-container flex h-20 items-center justify-between">
          <a href="#home" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#A3E635] font-mono text-xl font-black text-[#0B0D12]">
              R.
            </div>
            <span className="text-lg font-bold tracking-tight">
              rex<span className="text-[#A3E635]">.</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-gray-400 transition hover:text-[#A3E635]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-full border border-[#A3E635]/40 px-5 py-2.5 text-sm font-semibold text-[#A3E635] transition hover:bg-[#A3E635] hover:text-[#0B0D12] md:flex"
          >
            Let's talk <ArrowUpRight size={16} />
          </a>

          <button
            className="text-white md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-white/10 bg-[#11141C] px-6 py-6 md:hidden">
            <nav className="flex flex-col gap-5">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-gray-300 transition hover:text-[#A3E635]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* HERO */}
      <section id="home" className="grid-bg relative flex min-h-screen items-center pt-24">
        <div className="section-container grid items-center gap-14 py-20 lg:grid-cols-[1.3fr_0.7fr]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#A3E635]/20 bg-[#A3E635]/5 px-4 py-2 text-sm text-[#A3E635]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#A3E635]" />
              Developer & Digital Creator
            </div>

            <p className="mb-4 font-mono text-lg text-gray-400">
              Hello, world! I'm
            </p>

            <h1 className="mb-6 text-6xl font-black leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl">
              Rex<span className="text-[#A3E635]">.</span>
            </h1>

            <h2 className="mb-7 max-w-2xl text-2xl font-semibold leading-snug text-gray-300 sm:text-3xl">
              I build digital products that
              <span className="text-[#A3E635]"> make an impact.</span>
            </h2>

            <p className="mb-10 max-w-xl text-base leading-8 text-gray-400">
              I'm Bhaumik Kurrey, a computer applications student and aspiring
              software developer. I enjoy building applications, exploring
              technology, and turning ideas into real products.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-[#A3E635] px-7 py-4 font-bold text-[#0B0D12] transition hover:scale-105"
              >
                Explore my work <ArrowUpRight size={18} />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-4 font-semibold text-white transition hover:border-[#A3E635] hover:text-[#A3E635]"
              >
                Contact me <Mail size={18} />
              </a>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-5">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 font-semibold text-gray-400 transition hover:border-[#A3E635] hover:text-[#A3E635]"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto w-full max-w-md"
          >
            <div className="glow relative aspect-square overflow-hidden rounded-[2rem] border border-white/10 bg-[#171A22] p-6">
              <div className="absolute inset-0 bg-gradient-to-br from-[#A3E635]/10 via-transparent to-transparent" />

              <div className="relative flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#0B0D12]/80 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex gap-2">
                    <span className="h-3 w-3 rounded-full bg-red-400" />
                    <span className="h-3 w-3 rounded-full bg-yellow-400" />
                    <span className="h-3 w-3 rounded-full bg-green-400" />
                  </div>
                  <span className="font-mono text-xs text-gray-500">
                    rex.dev
                  </span>
                </div>

                <div className="font-mono text-sm leading-8">
                  <p className="text-gray-500">// About me</p>
                  <p>
                    <span className="text-purple-400">const</span>{' '}
                    <span className="text-[#A3E635]">developer</span> = {'{'}
                  </p>
                  <p className="pl-5">
                    name: <span className="text-orange-300">'Rex'</span>,
                  </p>
                  <p className="pl-5">
                    role: <span className="text-orange-300">'Developer'</span>,
                  </p>
                  <p className="pl-5">
                    focus: <span className="text-orange-300">'Building'</span>,
                  </p>
                  <p className="pl-5">
                    mindset: <span className="text-orange-300">'Learning'</span>
                  </p>
                  <p>{'}'}</p>
                  <p className="mt-5 text-[#A3E635]">
                    // Always building something.
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 pt-5">
                  <span className="text-xs text-gray-500">
                    Available for opportunities
                  </span>
                  <Sparkles className="text-[#A3E635]" size={20} />
                </div>
              </div>
            </div>

            <div className="absolute -right-5 -top-5 rounded-2xl border border-white/10 bg-[#171A22] p-4 shadow-xl">
              <Code2 className="text-[#A3E635]" size={26} />
            </div>

            <div className="absolute -bottom-5 -left-5 rounded-2xl border border-white/10 bg-[#171A22] p-4 shadow-xl">
              <Terminal className="text-[#A3E635]" size={26} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section-container py-28">
        <SectionTitle number="01" title="About me" subtitle="GET TO KNOW ME" />

        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h3 className="mb-6 text-2xl font-bold leading-relaxed sm:text-3xl">
              Curious mind. Creative builder.{' '}
              <span className="text-[#A3E635]">Future engineer.</span>
            </h3>

            <p className="mb-5 leading-8 text-gray-400">
              I'm Bhaumik Kurrey, also known as Rex. I'm pursuing a Bachelor
              of Computer Applications and working towards becoming a software
              developer.
            </p>

            <p className="leading-8 text-gray-400">
              I enjoy experimenting with technologies, developing mobile and
              web applications, and learning how software works behind the
              scenes. My goal is to keep improving and create products that
              solve real problems.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Code2, title: 'Development', desc: 'Building applications' },
              { icon: Layers, title: 'Projects', desc: 'Turning ideas into products' },
              { icon: Globe, title: 'Technology', desc: 'Exploring new tools' },
              { icon: GraduationCap, title: 'Learning', desc: 'Growing every day' },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/[0.07] bg-[#171A22] p-6 transition hover:-translate-y-1 hover:border-[#A3E635]/40"
              >
                <item.icon className="mb-5 text-[#A3E635]" size={27} />
                <h4 className="mb-2 font-bold">{item.title}</h4>
                <p className="text-sm leading-6 text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="border-y border-white/[0.06] bg-[#10131A] py-28">
        <div className="section-container">
          <SectionTitle number="02" title="Tech stack" subtitle="TOOLS I WORK WITH" />

          <p className="mb-10 max-w-xl leading-7 text-gray-400">
            Technologies and tools I've explored while learning and building
            projects.
          </p>

          <div className="flex flex-wrap gap-3">
            {skills.map((skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.04 }}
                className="rounded-xl border border-white/10 bg-[#171A22] px-6 py-4 text-sm font-medium text-gray-300 transition hover:border-[#A3E635]/50 hover:text-[#A3E635]"
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section-container py-28">
        <SectionTitle number="03" title="Featured projects" subtitle="THINGS I'VE BUILT" />

        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((project) => (
            <motion.article
              key={project.number}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group overflow-hidden rounded-3xl border border-white/[0.08] bg-[#171A22] transition hover:border-[#A3E635]/40"
            >
              <div className="relative flex h-52 items-center justify-center overflow-hidden bg-[#11141B]">
                <div
                  className={`absolute h-48 w-48 rounded-full blur-[90px] ${
                    project.accent === 'lime'
                      ? 'bg-[#A3E635]/20'
                      : 'bg-purple-500/20'
                  }`}
                />
                <div className="relative text-center">
                  <p className="mb-3 font-mono text-sm text-gray-500">
                    PROJECT_{project.number}
                  </p>
                  <h3 className="text-4xl font-black tracking-tight">
                    {project.name}
                    <span className="text-[#A3E635]">.</span>
                  </h3>
                </div>
                <span className="absolute right-6 top-6 text-sm font-mono text-gray-600">
                  {project.number}
                </span>
              </div>

              <div className="p-7 sm:p-9">
                <p className="mb-3 text-sm font-semibold text-[#A3E635]">
                  {project.category}
                </p>
                <h3 className="mb-4 text-2xl font-bold">{project.name}</h3>
                <p className="mb-7 leading-7 text-gray-400">
                  {project.description}
                </p>

                <div className="mb-8 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-gray-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 font-semibold text-white transition group-hover:text-[#A3E635]"
                >
                  View project <ExternalLink size={16} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* EDUCATION & CERTIFICATES */}
      <section id="journey" className="border-y border-white/[0.06] bg-[#10131A] py-28">
        <div className="section-container">
          <SectionTitle number="04" title="My journey" subtitle="EDUCATION & CERTIFICATES" />

          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h3 className="mb-7 flex items-center gap-3 text-xl font-bold">
                <GraduationCap className="text-[#A3E635]" />
                Education
              </h3>

              <div className="rounded-2xl border border-white/10 bg-[#171A22] p-7">
                <p className="mb-2 font-mono text-sm text-[#A3E635]">CURRENT</p>
                <h4 className="mb-2 text-xl font-bold">
                  Bachelor of Computer Applications
                </h4>
                <p className="text-gray-400">Kalinga University</p>
                <p className="mt-3 text-sm text-gray-500">
                  Computer Science & Information Technology
                </p>
              </div>
            </div>

            <div>
              <h3 className="mb-7 flex items-center gap-3 text-xl font-bold">
                <Sparkles className="text-[#A3E635]" />
                Certifications
              </h3>

              <div className="space-y-3">
                {certifications.map((certificate, index) => (
                  <div
                    key={certificate}
                    className="flex items-center gap-4 rounded-xl border border-white/[0.07] bg-[#171A22] p-4 transition hover:border-[#A3E635]/40"
                  >
                    <span className="font-mono text-sm text-[#A3E635]">
                      0{index + 1}
                    </span>
                    <span className="text-sm text-gray-300">{certificate}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section-container py-32">
        <div className="relative overflow-hidden rounded-[2rem] border border-[#A3E635]/20 bg-[#171A22] p-8 sm:p-16">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#A3E635]/10 blur-[100px]" />

          <div className="relative max-w-2xl">
            <p className="mb-5 font-mono text-sm text-[#A3E635]">
              HAVE A PROJECT IN MIND?
            </p>

            <h2 className="mb-6 text-4xl font-black leading-tight sm:text-6xl">
              Let's build something
              <span className="text-[#A3E635]"> great.</span>
            </h2>

            <p className="mb-9 leading-8 text-gray-400">
              I'm always interested in connecting with developers, exploring
              opportunities, and discussing interesting ideas.
            </p>

            <a
              href="mailto:bhaumikkurrey@gmail.com"
              className="inline-flex items-center gap-3 rounded-full bg-[#A3E635] px-7 py-4 font-bold text-[#0B0D12] transition hover:scale-105"
            >
              Get in touch <Mail size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/[0.06] py-8">
        <div className="section-container flex flex-col items-center justify-between gap-5 sm:flex-row">
          <a href="#home" className="text-xl font-black">
            rex<span className="text-[#A3E635]">.</span>
          </a>

          <p className="text-center text-sm text-gray-500">
            Designed & built by Rex · © {new Date().getFullYear()}
          </p>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com/rexx-7"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-sm font-bold text-gray-500 transition hover:text-[#A3E635]"
            >
              GH
            </a>
            <a
              href="https://x.com/@BhaumikKurrey"
              target="_blank"
              rel="noreferrer"
              aria-label="X"
              className="text-gray-500 transition hover:text-[#A3E635]"
            >
              𝕏
            </a>
            <a
              href="#home"
              className="text-gray-500 transition hover:text-[#A3E635]"
              aria-label="Back to top"
            >
              ↑
            </a>
          </div>
        </div>
      </footer>
    </main>
  )
}
