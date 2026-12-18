"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Award,
  Code2,
  Cpu,
  Database,
  ExternalLink,
  GitPullRequest,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Terminal,
  Trophy,
  Users,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { resumeData } from "@/data/resume";
import { ParticleCanvas } from "@/components/ParticleCanvas";

interface HeroStat {
  label: string;
  value: string;
  icon: React.ReactNode;
}

interface SkillGroup {
  title: string;
  icon: React.ReactNode;
  items: string[];
}

const heroStats: HeroStat[] = [
  {
    label: "Merged OSS PRs",
    value: "29",
    icon: <GitPullRequest className="w-5 h-5 text-cyan-400" />,
  },
  {
    label: "B.Tech CGPA",
    value: "9.5 / 10",
    icon: <GraduationCap className="w-5 h-5 text-cyan-400" />,
  },
  {
    label: "LeetCode Solved",
    value: "260+",
    icon: <Code2 className="w-5 h-5 text-cyan-400" />,
  },
  {
    label: "Society Members Led",
    value: "32",
    icon: <Users className="w-5 h-5 text-cyan-400" />,
  },
];

const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    icon: <Terminal className="w-5 h-5 text-cyan-400" />,
    items: resumeData.skills.languages,
  },
  {
    title: "Frontend",
    icon: <Layers className="w-5 h-5 text-cyan-400" />,
    items: resumeData.skills.frontend,
  },
  {
    title: "Backend & Databases",
    icon: <Database className="w-5 h-5 text-cyan-400" />,
    items: resumeData.skills.backend,
  },
  {
    title: "AI, Testing & DevOps",
    icon: <Cpu className="w-5 h-5 text-cyan-400" />,
    items: resumeData.skills.aiDevops,
  },
];

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Open Source", href: "#open-source" },
  { label: "Achievements", href: "#achievements" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Top Navigation */}
      <header className="sticky top-0 z-50 border-b border-zinc-800/60 bg-zinc-950/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a
            href="#"
            className="font-mono text-sm font-semibold tracking-tight text-white hover:text-cyan-400 transition-colors"
          >
            rishav.raj<span className="text-cyan-400">()</span>
          </a>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-zinc-400 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href={`mailto:${resumeData.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 px-4 py-1.5 text-xs font-medium text-cyan-300 hover:bg-cyan-500/20 transition-colors"
          >
            <Mail className="w-3.5 h-3.5" />
            Contact
          </a>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative min-h-[82vh] flex items-center justify-center overflow-hidden border-b border-zinc-900">
          <div className="absolute inset-0 pointer-events-none opacity-40">
            <ParticleCanvas particleCount={28} />
          </div>
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_50%_20%,rgba(6,182,212,0.14),transparent_65%)]" />

          <div className="relative z-10 max-w-5xl mx-auto px-6 py-24 text-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-medium text-cyan-300 mb-6"
            >
              <Sparkles className="w-3.5 h-3.5" />
              {resumeData.tagline}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-4"
            >
              {resumeData.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="text-xl sm:text-2xl font-medium text-cyan-400 mb-5"
            >
              {resumeData.title}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed"
            >
              Building full-stack AI evaluation systems, distributed TypeScript
              platforms, and compiler/runtime open-source contributions.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3 }}
              className="flex flex-wrap gap-3 justify-center mb-14"
            >
              <a
                href={resumeData.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-semibold px-6 py-2.5 text-sm transition-colors"
              >
                <FaGithub className="w-4 h-4" />
                GitHub
              </a>
              <a
                href={resumeData.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white font-medium px-6 py-2.5 text-sm transition-colors"
              >
                <FaLinkedin className="w-4 h-4" />
                LinkedIn
              </a>
              <a
                href={`mailto:${resumeData.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 font-medium px-6 py-2.5 text-sm transition-colors"
              >
                <Mail className="w-4 h-4" />
                Email Me
              </a>
            </motion.div>

            {/* Stats Bar */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.36 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto"
            >
              {heroStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-zinc-800/80 bg-zinc-900/60 backdrop-blur-sm p-4 flex flex-col items-center gap-1.5"
                >
                  {stat.icon}
                  <span className="text-2xl font-bold text-white">
                    {stat.value}
                  </span>
                  <span className="text-xs text-zinc-400">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* About & Education Section */}
        <section id="about" className="py-20 md:py-24 border-b border-zinc-900">
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-12">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-3">
                About & Education
              </h2>
              <p className="text-zinc-400 max-w-3xl leading-relaxed">
                I&apos;m {resumeData.name}, a B.Tech CSE (AI &amp; ML) student
                and full-stack systems engineer based in {resumeData.location}.
                I focus on TypeScript/Next.js frontends, NestJS and FastAPI
                backends, LLM evaluation pipelines, and open-source tooling.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {resumeData.education.map((edu) => (
                <div
                  key={edu.institution}
                  className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-400">
                        <GraduationCap className="w-4 h-4" />
                        Education
                      </span>
                      <span className="font-mono text-xs text-zinc-400">
                        {edu.duration}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-1">
                      {edu.institution}
                    </h3>
                    <p className="text-sm text-zinc-300 mb-3">{edu.degree}</p>
                    <p className="text-sm text-zinc-400">{edu.honors}</p>
                  </div>

                  <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between text-sm">
                    <span className="text-zinc-400">Academic Standing</span>
                    <span className="font-mono font-semibold text-cyan-400">
                      CGPA: {edu.gpa}
                    </span>
                  </div>
                </div>
              ))}

              {/* Leadership Card */}
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-400">
                      <Users className="w-4 h-4" />
                      Leadership
                    </span>
                    <span className="font-mono text-xs text-zinc-400">
                      {resumeData.leadership.duration}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-1">
                    {resumeData.leadership.role}
                  </h3>
                  <p className="text-sm text-zinc-300 mb-3">
                    {resumeData.leadership.organization}
                  </p>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {resumeData.leadership.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-zinc-800/80 flex flex-wrap gap-4 text-xs text-zinc-400">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                    {resumeData.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-zinc-500" />
                    {resumeData.phone}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Technical Skills Section */}
        <section
          id="skills"
          className="py-20 md:py-24 bg-zinc-900/30 border-b border-zinc-900"
        >
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-12">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-3">
                Technical Skills
              </h2>
              <p className="text-zinc-400 max-w-2xl">
                Core languages, frameworks, data stores, and AI/DevOps tooling
                used across production and open-source projects.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {skillGroups.map((group) => (
                <div
                  key={group.title}
                  className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6"
                >
                  <div className="flex items-center gap-2.5 mb-4">
                    {group.icon}
                    <h3 className="text-lg font-semibold text-white">
                      {group.title}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-zinc-800 bg-zinc-950/80 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:border-cyan-500/40 hover:text-cyan-300 transition-colors"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Selected Engineering Projects Section */}
        <section
          id="projects"
          className="py-20 md:py-24 border-b border-zinc-900"
        >
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-12">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-3">
                Selected Engineering Projects
              </h2>
              <p className="text-zinc-400 max-w-2xl">
                Full-stack AI diagnostics, peer-learning monorepos, and
                decoupled real-time analytics platforms.
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              {resumeData.projects.map((project) => (
                <article
                  key={project.name}
                  className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 flex flex-col justify-between hover:border-cyan-500/40 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <h3 className="text-xl font-semibold text-white">
                        {project.name}
                      </h3>
                      {project.links.demo && (
                        <span className="rounded-full bg-cyan-500/10 border border-cyan-500/30 px-2.5 py-0.5 text-[11px] font-medium text-cyan-300">
                          Live
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-zinc-300 leading-relaxed mb-3">
                      {project.description}
                    </p>

                    <ul className="space-y-1.5 mb-5">
                      {project.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="text-xs text-zinc-400 leading-relaxed flex gap-2"
                        >
                          <span className="text-cyan-400 mt-0.5">•</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-zinc-800/80 px-2 py-0.5 text-[11px] font-mono text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-3 pt-4 border-t border-zinc-800/80">
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.name} on GitHub`}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 hover:text-white transition-colors"
                      >
                        <FaGithub className="w-4 h-4" />
                        GitHub
                      </a>

                      {project.links.demo && (
                        <a
                          href={project.links.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Live demo for ${project.name}`}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Open Source Experience Section */}
        <section
          id="open-source"
          className="py-20 md:py-24 bg-zinc-900/30 border-b border-zinc-900"
        >
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-12">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-3">
                Open Source Experience
              </h2>
              <p className="text-zinc-400 max-w-2xl">
                Production contributions spanning compiler internals, runtime
                diagnostics, CI quality gates, and clinical genomics UI.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {resumeData.openSource.map((os) => (
                <article
                  key={os.name}
                  className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 flex flex-col justify-between hover:border-cyan-500/40 transition-colors"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <h3 className="text-xl font-semibold text-white">
                        {os.name}
                      </h3>
                      <span className="rounded-full bg-cyan-500/10 border border-cyan-500/30 px-2.5 py-0.5 text-xs font-medium text-cyan-300">
                        {os.role}
                      </span>
                    </div>

                    <ul className="space-y-2.5 mb-6">
                      {os.highlights.map((item) => (
                        <li
                          key={item}
                          className="text-sm text-zinc-300 leading-relaxed flex gap-2"
                        >
                          <span className="text-cyan-400 mt-1">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-4 pt-4 border-t border-zinc-800/80">
                    {os.repo && (
                      <a
                        href={os.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${os.name} repository on GitHub`}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
                      >
                        <FaGithub className="w-4 h-4" />
                        Repository
                      </a>
                    )}
                    {os.pr && (
                      <a
                        href={os.pr}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View pull request for ${os.name}`}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
                      >
                        <GitPullRequest className="w-4 h-4" />
                        Merged PR #5397
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Competitive Programming & Awards */}
        <section id="achievements" className="py-20 md:py-24">
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-12">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-3">
                Competitive Programming & Awards
              </h2>
              <p className="text-zinc-400 max-w-2xl">
                Algorithmic problem solving in {resumeData.competitiveProgramming.language}{" "}
                and national academic recognition.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
                <div className="flex items-center gap-2.5 mb-4">
                  <Code2 className="w-5 h-5 text-cyan-400" />
                  <h3 className="text-lg font-semibold text-white">
                    Competitive Programming ({resumeData.competitiveProgramming.language})
                  </h3>
                </div>
                <ul className="space-y-3 text-sm text-zinc-300">
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-400 mt-0.5">•</span>
                    <span>
                      <strong>LeetCode:</strong>{" "}
                      {resumeData.competitiveProgramming.leetcode.solved} DSA
                      problems solved ({resumeData.competitiveProgramming.leetcode.badge})
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-400 mt-0.5">•</span>
                    <span>
                      <strong>CodeChef:</strong>{" "}
                      {resumeData.competitiveProgramming.codechef.solved} problems
                      solved (Max Rating{" "}
                      {resumeData.competitiveProgramming.codechef.maxRating} across{" "}
                      {resumeData.competitiveProgramming.codechef.contests} rated
                      contests)
                    </span>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
                <div className="flex items-center gap-2.5 mb-4">
                  <Trophy className="w-5 h-5 text-cyan-400" />
                  <h3 className="text-lg font-semibold text-white">
                    Honors & Awards
                  </h3>
                </div>
                <ul className="space-y-3 text-sm text-zinc-300">
                  {resumeData.awards.map((award) => (
                    <li key={award} className="flex items-start gap-2">
                      <Award className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{award}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-900 bg-zinc-950 py-12">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-400">
          <div>
            <p className="font-medium text-zinc-200">{resumeData.name}</p>
            <p className="text-xs text-zinc-500 mt-1">
              {resumeData.location} • {resumeData.email}
            </p>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={resumeData.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 transition-colors"
            >
              GitHub
            </a>
            <a
              href={resumeData.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${resumeData.email}`}
              className="hover:text-cyan-400 transition-colors"
            >
              Email
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
