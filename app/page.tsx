'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-8 py-6 mix-blend-difference">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link href="/" className="text-white font-display text-xl font-medium tracking-tight">
            A.
          </Link>
          <div className="flex gap-8 text-sm text-white">
            <Link href="#work" className="hover:text-terracotta transition-colors">Work</Link>
            <Link href="#about" className="hover:text-terracotta transition-colors">About</Link>
            <Link href="#contact" className="hover:text-terracotta transition-colors">Contact</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center px-8 pt-20">
        <div className="max-w-7xl mx-auto w-full">
          <div
            className={`transition-all duration-1000 ease-out ${
              mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <p className="text-terracotta text-sm font-medium tracking-widest uppercase mb-4">
              Developer & Creator
            </p>
            <h1 className="font-display text-charcoal mb-6 leading-[1.1]">
              Albary
            </h1>
            <p className="text-xl max-w-2xl text-ink leading-relaxed mb-8">
              Building innovative digital experiences at the intersection of
              <span className="text-terracotta"> technology</span> and{' '}
              <span className="text-terracotta"> creativity</span>.
            </p>
            <div className="flex gap-4">
              <Link
                href="#work"
                className="px-8 py-3 bg-charcoal text-cream rounded-full hover:bg-terracotta transition-colors duration-300"
              >
                View Work
              </Link>
              <Link
                href="#contact"
                className="px-8 py-3 border-2 border-charcoal text-charcoal rounded-full hover:bg-charcoal hover:text-cream transition-colors duration-300"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Work Section */}
      <section id="work" className="py-32 px-8 bg-sand">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <p className="text-terracotta text-sm font-medium tracking-widest uppercase mb-4">
              Selected Work
            </p>
            <h2 className="font-display text-charcoal">Projects</h2>
          </div>

          <div className="grid gap-8">
            {/* Project 1 */}
            <div className="group bg-cream p-8 hover:bg-mist transition-all duration-500 cursor-pointer">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-display text-3xl text-charcoal group-hover:text-terracotta transition-colors">
                  Among Us Agents
                </h3>
                <span className="text-sm text-ink">2026</span>
              </div>
              <p className="text-ink mb-4 max-w-2xl">
                A social deduction game with AI agents, complete with token economy and
                blockchain integration. Built for Moltiverse Hackathon.
              </p>
              <div className="flex gap-3">
                <span className="px-3 py-1 bg-charcoal text-cream text-xs rounded-full">
                  Next.js
                </span>
                <span className="px-3 py-1 bg-charcoal text-cream text-xs rounded-full">
                  Solidity
                </span>
                <span className="px-3 py-1 bg-charcoal text-cream text-xs rounded-full">
                  Monad
                </span>
              </div>
            </div>

            {/* Project 2 */}
            <div className="group bg-cream p-8 hover:bg-mist transition-all duration-500 cursor-pointer">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-display text-3xl text-charcoal group-hover:text-terracotta transition-colors">
                  OpenClaw Assistant
                </h3>
                <span className="text-sm text-ink">Ongoing</span>
              </div>
              <p className="text-ink mb-4 max-w-2xl">
                Personal AI assistant configured with specialized skills for development,
                deployment, and automation tasks.
              </p>
              <div className="flex gap-3">
                <span className="px-3 py-1 bg-charcoal text-cream text-xs rounded-full">
                  AI
                </span>
                <span className="px-3 py-1 bg-charcoal text-cream text-xs rounded-full">
                  Automation
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <p className="text-terracotta text-sm font-medium tracking-widest uppercase mb-4">
                About
              </p>
              <h2 className="font-display text-charcoal mb-8">Who I Am</h2>
              <p className="text-ink leading-relaxed mb-6">
                I'm a developer passionate about creating meaningful digital
                experiences. Based in Yogyakarta, Indonesia, I work with modern
                technologies to build applications that solve real problems.
              </p>
              <p className="text-ink leading-relaxed mb-6">
                My interests span web development, blockchain, AI agents, and
                automation. I believe in the power of technology to transform ideas
                into reality.
              </p>
              <p className="text-ink leading-relaxed">
                When I'm not coding, I'm exploring new technologies, participating
                in hackathons, and contributing to the developer community.
              </p>
            </div>

            <div>
              <p className="text-terracotta text-sm font-medium tracking-widest uppercase mb-4">
                Skills
              </p>
              <h2 className="font-display text-charcoal mb-8">What I Do</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-display text-xl text-charcoal mb-2">
                    Frontend Development
                  </h3>
                  <p className="text-ink text-sm">
                    Next.js, React, TypeScript, Tailwind CSS
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-xl text-charcoal mb-2">
                    Blockchain & Web3
                  </h3>
                  <p className="text-ink text-sm">
                    Solidity, Smart Contracts, Monad Testnet
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-xl text-charcoal mb-2">
                    AI & Automation
                  </h3>
                  <p className="text-ink text-sm">
                    AI Agents, OpenClaw, Automation Workflows
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-xl text-charcoal mb-2">
                    Deployment & DevOps
                  </h3>
                  <p className="text-ink text-sm">
                    Vercel, Docker, CI/CD
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-8 bg-charcoal">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-terracotta text-sm font-medium tracking-widest uppercase mb-4">
            Contact
          </p>
          <h2 className="font-display text-cream mb-6">Let's Work Together</h2>
          <p className="text-sand text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
            Have a project in mind? I'd love to hear about it. Let's create
            something amazing together.
          </p>
          <a
            href="mailto:abaymuhammad33@gmail.com"
            className="inline-block px-8 py-4 bg-terracotta text-cream rounded-full hover:bg-sage transition-colors duration-300 text-lg"
          >
            Say Hello
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-8 bg-charcoal border-t border-sand">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sand text-sm">© 2026 Albary. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-sand">
            <a href="https://github.com/albary" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a
              href="https://twitter.com/albary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Twitter
            </a>
            <a
              href="https://linkedin.com/in/albary"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
