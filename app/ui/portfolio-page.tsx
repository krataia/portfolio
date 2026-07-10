import type { Handle } from 'remix/ui'

import { Document } from './document.tsx'
import { HeroAscii } from '../../components/ui/hero-ascii.tsx'
import projectsData from '../data/projects.json' with { type: 'json' }

interface Project {
  name: string
  description: string
  version: string
  published: string
  url: string
  category: string
  tech: string[]
  featured: boolean
}

export function PortfolioPage() {
  return () => (
    <Document head={<PortfolioHead />} title="Kittipong Moodjun - Full-Stack Developer">
      <main className="min-h-screen bg-black text-white font-mono">
        <HeroAscii />
        <AboutSection />
        <ProjectsSection />
        <ContactSection />
        <FooterSection />
      </main>
    </Document>
  )
}

function PortfolioHead() {
  return () => (
    <>
      <meta name="color-scheme" content="dark" />
      <meta name="description" content="Kittipong Moodjun - Full-Stack Developer portfolio" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&display=swap"
      />
    </>
  )
}

function SectionDivider() {
  return () => (
    <div className="flex items-center gap-2 opacity-40">
      <div className="w-8 h-px bg-white"></div>
      <span className="text-white text-[10px] font-mono tracking-wider">///</span>
      <div className="flex-1 h-px bg-white"></div>
    </div>
  )
}

function CornerAccents() {
  return () => (
    <>
      <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-white/30"></div>
      <div className="absolute top-0 right-0 w-6 h-6 border-t border-r border-white/30"></div>
      <div className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-white/30"></div>
      <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-white/30"></div>
    </>
  )
}

function AboutSection() {
  return () => (
    <section id="about" className="relative py-20 lg:py-32 px-6 lg:px-16">
      <div className="container mx-auto max-w-4xl relative">
        <CornerAccents />

        <div className="flex items-center gap-2 mb-3 opacity-60">
          <div className="w-8 h-px bg-white"></div>
          <span className="text-white text-[10px] font-mono tracking-wider">002</span>
          <div className="flex-1 h-px bg-white"></div>
        </div>

        <div className="relative mb-8">
          <div className="hidden lg:block absolute -left-3 top-0 bottom-0 w-1 dither-pattern opacity-40"></div>
          <h2
            className="text-xl lg:text-3xl font-bold text-white font-mono tracking-wider"
            style={{ letterSpacing: '0.1em' }}
          >
            ABOUT
            <span className="block text-white/70 text-sm lg:text-base mt-1 font-normal tracking-normal">
              // system.profile
            </span>
          </h2>
        </div>

        <div className="hidden lg:flex gap-1 mb-6 opacity-40">
          {Array.from({ length: 60 }).map((_, i) => (
            <div key={i} className="w-0.5 h-0.5 bg-white rounded-full"></div>
          ))}
        </div>

        <div className="relative border border-white/20 p-6 lg:p-8 bg-white/5">
          <div className="absolute top-2 left-2 text-[8px] text-white/40 font-mono">
            PROFILE.DATA
          </div>

          <p className="text-sm lg:text-base text-gray-300 leading-relaxed font-mono opacity-90 mt-4">
            Kratai B
          </p>

          <div className="mt-6 pt-6 border-t border-white/10">
            <div className="flex items-center gap-2 mb-4 opacity-60">
              <span className="text-[9px] font-mono text-white/60">TECH_STACK:</span>
              <div className="flex-1 h-px bg-white/20"></div>
            </div>
            <div className="flex flex-wrap gap-2">
              <TechTag>TypeScript</TechTag>
              <TechTag>React</TechTag>
              <TechTag>Node.js</TechTag>
              <TechTag>Go</TechTag>
              <TechTag>Rust</TechTag>
              <TechTag>PostgreSQL</TechTag>
              <TechTag>MySQL</TechTag>
              <TechTag>MongoDB</TechTag>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-2 mt-6 opacity-40">
            <span className="text-white text-[9px] font-mono">∞</span>
            <div className="flex-1 h-px bg-white/20"></div>
            <span className="text-white text-[9px] font-mono">CONTINUOUS.LEARNING</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function TechTag(handle: Handle<{ children: string }>) {
  return () => (
    <span className="px-3 py-1 text-[10px] lg:text-xs font-mono border border-white/30 text-white/80 hover:bg-white hover:text-black transition-all duration-200">
      {handle.props.children}
    </span>
  )
}

function ProjectsSection() {
  return () => {
    let featuredProjects = (projectsData as Project[]).filter((p) => p.featured)
    return (
      <section id="projects" className="relative py-20 lg:py-32 px-6 lg:px-16">
        <div className="container mx-auto max-w-5xl relative">
          <CornerAccents />

          <div className="flex items-center gap-2 mb-3 opacity-60">
            <div className="w-8 h-px bg-white"></div>
            <span className="text-white text-[10px] font-mono tracking-wider">003</span>
            <div className="flex-1 h-px bg-white"></div>
          </div>

          <div className="relative mb-8">
            <div className="hidden lg:block absolute -left-3 top-0 bottom-0 w-1 dither-pattern opacity-40"></div>
            <h2
              className="text-xl lg:text-3xl font-bold text-white font-mono tracking-wider"
              style={{ letterSpacing: '0.1em' }}
            >
              PROJECTS
              <span className="block text-white/70 text-sm lg:text-base mt-1 font-normal tracking-normal">
                // output.builds [{featuredProjects.length}]
              </span>
            </h2>
          </div>

          <div className="hidden lg:flex gap-1 mb-6 opacity-40">
            {Array.from({ length: 60 }).map((_, i) => (
              <div key={i} className="w-0.5 h-0.5 bg-white rounded-full"></div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
            {featuredProjects.map((project, index) => (
              <ProjectCard
                key={project.name}
                index={String(index + 1).padStart(3, '0')}
                title={project.name.toUpperCase()}
                description={project.description}
                tech={project.tech}
                href={project.url}
                version={project.version}
                published={project.published}
                category={project.category}
              />
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-white/10">
            <div className="flex items-center gap-2 mb-4 opacity-60">
              <span className="text-[9px] font-mono text-white/60">ALL.PACKAGES:</span>
              <div className="flex-1 h-px bg-white/20"></div>
              <span className="text-[9px] font-mono text-white/60">{(projectsData as Project[]).length}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {(projectsData as Project[]).map((project) => (
                <a
                  key={project.name}
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] font-mono px-2 py-1 border border-white/20 text-white/50 hover:text-white hover:border-white/40 transition-all no-underline"
                >
                  {project.name}
                </a>
              ))}
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-2 mt-8 opacity-40">
            <span className="text-white text-[9px] font-mono">∞</span>
            <div className="flex-1 h-px bg-white/20"></div>
            <span className="text-white text-[9px] font-mono">MORE.IN.COMING</span>
          </div>
        </div>
      </section>
    )
  }
}

function ProjectCard(
  handle: Handle<{
    index: string
    title: string
    description: string
    tech: string[]
    href: string
    version: string
    published: string
    category: string
  }>,
) {
  return () => {
    let { index, title, description, tech, href, version, published, category } = handle.props
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="relative group border border-white/20 p-5 lg:p-6 bg-white/5 hover:bg-white/10 hover:border-white/40 transition-all duration-200 no-underline"
      >
        <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-white/40 group-hover:border-white transition-colors"></div>
        <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-white/40 group-hover:border-white transition-colors"></div>
        <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-white/40 group-hover:border-white transition-colors"></div>
        <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-white/40 group-hover:border-white transition-colors"></div>

        <div className="flex items-center justify-between mb-3">
          <span className="text-[9px] font-mono text-white/40">[{index}]</span>
          <span className="text-[8px] font-mono px-2 py-0.5 border border-white/20 text-white/50 uppercase">
            {category}
          </span>
        </div>

        <h3
          className="text-base lg:text-lg font-bold text-white font-mono tracking-wider mb-2"
          style={{ letterSpacing: '0.08em' }}
        >
          {title}
        </h3>

        <p className="text-xs text-gray-400 leading-relaxed font-mono mb-4">{description}</p>

        <div className="flex flex-wrap gap-1.5 mb-3">
          {tech.map((t) => (
            <span
              key={t}
              className="text-[9px] font-mono px-2 py-0.5 border border-white/20 text-white/60"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-white/10">
          <span className="text-[9px] font-mono text-white/40">v{version}</span>
          <span className="text-[9px] font-mono text-white/40">{published}</span>
        </div>

        <div className="absolute bottom-2 right-2 text-[8px] font-mono text-white/20 group-hover:text-white/40 transition-colors">
          →
        </div>
      </a>
    )
  }
}

function ContactSection() {
  return () => (
    <section id="contact" className="relative py-20 lg:py-32 px-6 lg:px-16">
      <div className="container mx-auto max-w-3xl relative">
        <CornerAccents />

        <div className="flex items-center gap-2 mb-3 opacity-60">
          <div className="w-8 h-px bg-white"></div>
          <span className="text-white text-[10px] font-mono tracking-wider">004</span>
          <div className="flex-1 h-px bg-white"></div>
        </div>

        <div className="relative mb-8">
          <div className="hidden lg:block absolute -left-3 top-0 bottom-0 w-1 dither-pattern opacity-40"></div>
          <h2
            className="text-xl lg:text-3xl font-bold text-white font-mono tracking-wider"
            style={{ letterSpacing: '0.1em' }}
          >
            CONTACT
            <span className="block text-white/70 text-sm lg:text-base mt-1 font-normal tracking-normal">
              // establish.connection
            </span>
          </h2>
        </div>

        <div className="hidden lg:flex gap-1 mb-6 opacity-40">
          {Array.from({ length: 60 }).map((_, i) => (
            <div key={i} className="w-0.5 h-0.5 bg-white rounded-full"></div>
          ))}
        </div>

        <div className="relative border border-white/20 p-6 lg:p-8 bg-white/5">
          <div className="absolute top-2 left-2 text-[8px] text-white/40 font-mono">
            CHANNELS.OPEN
          </div>

          <p className="text-sm lg:text-base text-gray-300 leading-relaxed font-mono opacity-90 mt-4 mb-6">
            Ready to collaborate? Connect through these channels.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 lg:gap-4">
            <ContactLink href="https://github.com/Krataia" label="GITHUB" index="01" />
            <ContactLink href="https://www.npmjs.com/~krataib" label="NPM" index="02" />
          </div>

          <div className="hidden lg:flex items-center gap-2 mt-6 opacity-40">
            <span className="text-white text-[9px] font-mono"></span>
            <div className="flex-1 h-px bg-white/20"></div>
            <span className="text-white text-[9px] font-mono">STATUS: AVAILABLE</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function ContactLink(handle: Handle<{ href: string; label: string; index: string }>) {
  return () => {
    let { href, label, index } = handle.props
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="relative group flex items-center gap-3 px-5 py-3 border border-white/30 text-white font-mono text-xs hover:bg-white hover:text-black transition-all duration-200 no-underline"
      >
        <span className="text-[9px] text-white/40 group-hover:text-black/40">[{index}]</span>
        <span className="tracking-wider">{label}</span>
        <svg
          viewBox="0 0 16 16"
          fill="none"
          className="w-3 h-3 ml-auto group-hover:translate-x-0.5 transition-transform"
        >
          <path
            d="M6 3H3a1 1 0 00-1 1v9a1 1 0 001 1h9a1 1 0 001-1v-3M10 2h4v4M14 2L7 9"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </a>
    )
  }
}

function FooterSection() {
  return () => (
    <footer className="relative border-t border-white/20 bg-black/40 backdrop-blur-sm py-4 px-6 lg:px-8">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3 lg:gap-6 text-[8px] lg:text-[9px] font-mono text-white/50">
          <span className="hidden lg:inline">PORTFOLIO.ACTIVE</span>
          <span className="lg:hidden">PORT.ACT</span>
          <div className="hidden lg:flex gap-1">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="w-1 bg-white/30"
                style={{ height: `${Math.random() * 12 + 4}px` }}
              ></div>
            ))}
          </div>
          <span>V1.0.0</span>
        </div>

        <div className="flex items-center gap-2 lg:gap-4 text-[8px] lg:text-[9px] font-mono text-white/50">
          <span className="hidden lg:inline">&copy; 2026 KITTI.PONG</span>
          <span className="lg:hidden">&copy; 2026</span>
          <div className="flex gap-1">
            <div className="w-1 h-1 bg-white/60 rounded-full animate-pulse"></div>
            <div
              className="w-1 h-1 bg-white/40 rounded-full animate-pulse"
              style={{ animationDelay: '0.2s' }}
            ></div>
            <div
              className="w-1 h-1 bg-white/20 rounded-full animate-pulse"
              style={{ animationDelay: '0.4s' }}
            ></div>
          </div>
        </div>
      </div>
    </footer>
  )
}
