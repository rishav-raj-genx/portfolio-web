"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { resumeData } from "@/data/resume";
import { FaGithub, FaLinkedIn, FaGlobe } from "react-icons/fa";
import { ParticleCanvas } from "@/components/ParticleCanvas";

interface Stat {
  label: string;
  value: string;
  icon: React.ReactNode;
}

const stats: Stat[] = [
  { label: "Projects Built", value: "6+", icon: <FaGithub /> },
  { label: "Open Source PRs", value: "28+", icon: <FaGithub /> },
  { label: "LeetCode Problems", value: "260+", icon: <FaGlobe /> },
];

export default function Home() {
  return (
    <div
      className="min-h-screen bg-gradient-to-br from-black via-navy to-zinc-900 text-white font-sans overflow-x-hidden"
    >
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center position-relative">
        <div
          className="absolute inset-0 bg-[radial-gradient(ell_at_50%_20%,rgba(0,100,200,0.15),transparent)]"
        />
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <motion.h1
            className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6"
            animate={{ opacity: [0, 1], y: [50, 0] }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="block">
              Full-Stack & AI Systems Engineer
            </span>
            <span className="block text-3xl sm:text-xl mt-2 text-zinc-400">
              transforming ideas into intelligent, interactive experiences
            </span>
          </motion.h1>

          <motion.p
            className="text-lg text-zinc-300 max-w-2xl mx-auto mb-12 animate-fadeInUp"
            animate={{ opacity: [0, 1], y: [30, 0] }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Building diagnostic platforms, AI evaluation pipelines, and open-source contributions that bridge the gap between code and cognition.
          </motion.p>

          {/* Stats Bar */}
          <div className="grid grid-cols-3 gap-8 md:grid-cols-4 justify-center mb-16">
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                className="flex flex-col items-center gap-2"
                animate={{ opacity: [0, 1], scale: [0.8, 1] }}
                transition={{ duration: 0.6, delay: 0.6 + stat.label.indexOf("Open") * 0.1 }}
              >
                <span className="text-3xl font-semibold text-cyan-500">{stat.value}</span>
                <span className="text-zinc-400 text-sm uppercase tracking-wider">{stat.label}</span>
                {stat.icon && React.cloneElement(stat.icon, { className: "w-8 h-8 text-zinc-600" })}
              </motion.div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex gap-4 justify-center">
            <motion.a
              href={resumeData.github}
              className="bg-cyan-600 hover:bg-cyan-400 text-white font-medium px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/20"
              animate={{ transition: { type: "spring", stiffness: 300, damping: 30 } }}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub Profile
            </motion.a>

            <motion.a
              href={resumeData.linkedin}
              className="bg-white hover:bg-zinc-800 text-black font-medium px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg shadow-white/20"
              animate={{ transition: { type: "spring", stiffness: 300, damping: 30 } }}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn Profile
            </motion.a>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            className="mt-16 pt-8 border-t border-zinc-800/30 animate-bounce"
            animate={{
              y: [0, -20, 0],
              transition: { duration: 2, repeat: Infinity, ease: "sin.inOut" },
            }}
          >
            <svg
              className="w-6 h-6 text-zinc-500"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z" />
            </svg>
            <span className="text-xs text-zinc-500 ml-2">Scroll</span>
          </motion.div>
        </div>

        {/* Background Grid Pattern */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0, 150, 255, 0.03) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        >
          <div
            className="absolute inset-0 bg-[url('data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%3E%3Cg%20fill%3D%22%230064C8%22%3E%3Cpath%20d%3D%22M36 34H26v-6h10v6zM26 10H16v-4h10v4zM16 54H6v-4h10v4zM6 44H0v-4h6v4zM6 24H0v-4h6v4zM0 34h10v-6H0v6zM6 24H0v-4h6v4zM0 14h10v-6H0v6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%22)]"
          />
        </div>

        {/* Floating Cyan Dot */}
        <div
          className="absolute bottom-8 right-8 animate-pulse slow"
          style={{
            background: "rgba(0, 180, 240, 0.3)",
            width: "30px",
            height: "30px",
            borderRadius: "50%",
            backdropFilter: "blur(10px)",
          }}
        />
      </section>

      {/* About Section */}
      <section className="py-24 md:py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
                About Me
              </h2>
              <p className="text-zinc-400 leading-relaxed text-lg">
                I'm {resumeData.name}, a Full-Stack & AI Systems Engineer passionate about building intelligent applications and contributing to open-source. With a B.Tech in Computer Science & Engineering (AI & ML), I specialize in the entire stack — from Next.js frontends with TypeScript to FastAPI microservices and LLM evaluation pipelines.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-4">
                <motion.div
                  animate={{ opacity: [0, 1], y: [20, 0] }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="p-6 rounded-2xl bg-zinc-900/50 backdrop-blur-sm border border-zinc-800/20"
                >
                  <p className="text-zinc-300 text-sm">
                    <strong>Location:</strong> {resumeData.location}
                  </p>
                  <p className="text-zinc-300 text-sm mt-2">
                    <strong>Contact:</strong> {resumeData.phone} | {resumeData.email}
                  </p>
                </motion.div>

                <motion.div
                  animate={{ opacity: [0, 1], y: [20, 0] }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="p-6 rounded-2xl bg-zinc-900/50 backdrop-blur-sm border border-zinc-800/20"
                >
                  <p className="text-zinc-300 text-sm">
                    <strong>GitHub:</strong> {resumeData.github}
                  </p>
                  <p className="text-zinc-300 text-sm mt-2">
                    <strong>LinkedIn:</strong> {resumeData.linkedin}
                  </p>
                </motion.div>
              </div>
            </div>

            {/* Skills Visualization */}
            <div className="space-y-8">
              <h3 className="text-3xl font-bold tracking-tight mb-8">Technical Skills</h3>

              <div className="space-y-4">
                {resumeData.skills.languages.map((lang, i) => (
                  <motion.div
                    key={lang}
                    className="flex items-center gap-4 p-4 rounded-xl bg-zinc-900/50 backdrop-blur-sm border border-zinc-800/20"
                    animate={{ opacity: [0, 1], x: [-20, 0] }}
                    transition={{ duration: 0.6, delay: 0.1 * i }}
                  >
                    <span className="text-zinc-400 flex-1">{lang}</span>
                    <div
                      className="w-full h-2 rounded-full bg-zinc-800/50 overflow-hidden bg-[radial-gradient(ell_at_0%_0%,#c9f,transparent)]"
                    >
                      <div
                        className="h-full rounded-full bg-cyan-600 w-{{ Math.min(90, 20 + i * 10) }}%"
                        style={{ transition: `width 1.2s ease-out ${0.1 * i}s}` }}
                        aria-label={`Progress: ${lang}`}
                      />
                    </div>
                  </motion.div>
                ))}

                {resumeData.skills.frontend.map((skill, i) => (
                  <motion.div
                    key={skill}
                    className="flex items-center gap-4 p-4 rounded-xl bg-zinc-900/50 backdrop-blur-sm border border-zinc-800/20"
                    animate={{ opacity: [0, 1], x: [-20, 0] }}
                    transition={{ duration: 0.6, delay: 0.1 * i }}
                  >
                    <span className="text-zinc-400 flex-1">{skill}</span>
                    <div
                      className="w-full h-2 rounded-full bg-zinc-800/50 overflow-hidden bg-[radial-gradient(ell_at_0%_0%,#c9f,transparent)]"
                    >
                      <div
                        className="h-full rounded-full bg-cyan-600 w-{{ Math.min(95, 30 + i * 12) }}%"
                        style={{ transition: `width 1.2s ease-out ${0.1 * i}s}` }}
                        aria-label={`Progress: ${skill}`}
                      />
                    </div>
                  </motion.div>
                ))}

                {resumeData.skills.backend.map((skill, i) => (
                  <motion.div
                    key={skill}
                    className="flex items-center gap-4 p-4 rounded-xl bg-zinc-900/50 backdrop-blur-sm border border-zinc-800/20"
                    animate={{ opacity: [0, 1], x: [-20, 0] }}
                    transition={{ duration: 0.6, delay: 0.1 * i }}
                  >
                    <span className="text-zinc-400 flex-1">{skill}</span>
                    <div
                      className="w-full h-2 rounded-full bg-zinc-800/50 overflow-hidden bg-[radial-gradient(ell_at_0%_0%,#c9f,transparent)]"
                    >
                      <div
                        className="h-full rounded-full bg-cyan-600 w-{{ Math.min(92, 40 + i * 10) }}%"
                        style={{ transition: `width 1.2s ease-out ${0.1 * i}s}` }}
                        aria-label={`Progress: ${skill}`}
                      />
                    </div>
                  </motion.div>
                ))}

                {resumeData.skills.ai_devops.map((skill, i) => (
                  <motion.div
                    key={skill}
                    className="flex items-center gap-4 p-4 rounded-xl bg-zinc-900/50 backdrop-blur-sm border border-zinc-800/20"
                    animate={{ opacity: [0, 1], x: [-20, 0] }}
                    transition={{ duration: 0.6, delay: 0.1 * i }}
                  >
                    <span className="text-zinc-400 flex-1">{skill}</span>
                    <div
                      className="w-full h-2 rounded-full bg-zinc-800/50 overflow-hidden bg-[radial-gradient(ell_at_0%_0%,#c9f,transparent)]"
                    >
                      <div
                        className="h-full rounded-full bg-cyan-600 w-{{ Math.min(88, 50 + i * 8) }}%"
                        style={{ transition: `width 1.2s ease-out ${0.1 * i}s}` }}
                        aria-label={`Progress: ${skill}`}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-24 md:py-32 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Engineering Projects
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              Hand-crafted full-stack applications and open-source contributions
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {resumeData.projects.map((project) => (
              <motion.div
                key={project.name}
                className="group rounded-2xl bg-zinc-900/50 backdrop-blur-sm border border-zinc-800/20 overflow-hidden hover:border-cyan-500/50 transition-all duration-500"
                animate={{ opacity: [0, 1], y: [30, 0] }}
                transition={{ duration: 0.8, delay: 0.1 * resumeData.projects.indexOf(project) }}
              >
                <div
                  className="relative h-64 bg-gradient-to-b from-zinc-800 via-zinc-900 to-zinc-950 overflow-hidden"
                >
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-cyan-500/20 via-cyan-500/10 to-transparent"
                  />
                  {/* Demo link badge */}
                  {project.links.demo && (
                    <div
                      className="absolute top-4 left-4 bg-cyan-600/90 text-cyan-950 text-xs font-medium px-3 py-1 rounded"
                    >
                      Live Demo
                    </div>
                  )}
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-medium mb-2">{project.name}</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tech.map(
                      (tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center rounded-full bg-zinc-800/50 text-zinc-400 text-xs px-2.5 py-0.5 transition-colors hover:bg-cyan-600/30 hover:text-cyan-500"
                        >
                          {tech}
                        </span>
                      )
                    )}
                  </div>

                  <div className="mt-4 flex gap-3">
                    {project.links.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-800/50 text-zinc-400 hover:bg-cyan-600/30 hover:text-cyan-500 transition-colors"
                        aria-label={`View ${project.name} on GitHub`}
                      >
                        <svg
                          className="w-4 h-4"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path
                            d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.3 8.207 11.387.599.111.793-.262.793-.575v2.218c-.597.417-1.188.768-1.987.94-.797.152-1.648.114-2.397.114-.794 0-1.533-.254-2.03-.567.221.031.428.068.63.068.896 0 1.527.368 2.23.74.535.271.871.66.959 1.358-.143.272-.178.52-.178.83 0 .645.36 1.134.897 1.294-.678.489-1.297.658-2.023.658-2.191 0-3.285-.937-3.375-2.018.089.015.173.023.258.023.644 0 1.062.357 2.052.811 2.577-.087.086-.176.167-.176.251 0 .388.133.68.373.83-.21.375-.63.668-1.078.668-1.21 0-1.395-.57-1.58-1.298-.157-.457-.03-1.168.265-1.423.309-.263.65-.428 1.077-.428 1.569 0 2.438.89 2.618 2.128a11.81 11.81 0 0 1-.608 2.106c-.378.358-.887.53-1.468.53-.769 0-1.464-.225-1.987-.526v2.218c-.441.181-.861.283-1.24.283.689 0 1.275.37 1.588.74.314.37.6 1.01.6 1.853.094.847.096 1.696.01 2.547-.068.056-.138.11-.206.153-.071.042-.151.076-.239.076-.188 0-.378-.034-.558-.088.609-.128 1.07-.336 1.446-.678.376-.342.511-.851.37-1.349-.14-.498-.436-.866-.829-.967-.391-.1-.827-.15-1.195-.15-.696 0-1.279.248-1.637.588-.358.34-.678.678-.878.987-.2.318-.35.666-.35 1.044 0 .388.05.718.118.978.06.26.067.53.096.808.096.589 0 1.074-.3 1.525-.78.587-.508.897-1.208.897-2.085v-2.218c-.03-.533-.22-1.023-.533-1.378-.31-.355-.69-.56-1.136-.56-.869 0-1.532.375-1.82.81-.185.256-.352.507-.444.688l-.005.005c-.509.12-1.04.195-1.563.23-.523.035-.972.055-1.378.055-1.099 0-1.958-.413-2.509-1.197.55-.788.805-1.812.805-2.99 0-1.205-.6-2.167-1.568-2.547-.968-.387-1.695-.67-2.318-.783-.623-.113-1.219-.15-1.766-.15-.697 0-1.205.112-1.535.275-.33.163-.52.298-.66.363-.138.065-.28.095-.42.095-.469 0-.866-.123-1.19-.316-.329-.193-.575-.397-.754-.515-.03-.023-.05-.043-.06-.067.244-.202.388-.39.485-.57.071-.127.107-.247.119-.346.032-.168.017-.33-.01-.464-.088-.203-.442-.464-.608-.668-.895-.102-.135-.176-.258-.176-.419 0-.315.05-.57.12-.77.07-.2.145-.33.254-.39.12-.104.213-.14.303-.14.293 0 .552.11.76.275.27.225.42.42.55.54.31.28.54.45.71.53.34.16.61.31.81.41.3.17.48.48.55.79.1.55.12 1.328.18 2.237.18 1.028 0 1.826-.23 2.418-.65.592-.42.93-1.01.93-1.767 0-.698-.17-1.293-.436-1.787-.266-.495-.675-.783-.977-.885-.303-.097-.55-.15-.77-.15-.294 0-.55.08-.73.215-.3.25-.51.47-.64.63-.26.31-.53.55-.69.77z"
                          />
                        </svg>
                        GitHub
                      </a>
                    )}

                    {project.links.demo && (
                      <a
                        href={project.links.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-600/20 text-cyan-400 hover:bg-cyan-600/30 hover:text-cyan-500 transition-colors"
                        aria_label={`Live demo for ${project.name}`}
                      >
                        <svg
                          className="w-4 h-4"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path
                            d="M12 2s8 5.5 8 10c0 .5-.09.9-.25 1.3L21.7 17.5c.35-.9.35-1.6 0-2.2L12 6l-7 4.5c-.35.9-.35 1.6 0 2.2L3 22c0 .5.09.9.25 1.3l7.5-3.5L12 2zm-4 8.5L9 5l4.5 5.5L3 13.5zM7.5 18.5l-1.5-2.5 4.5-3.5L15 15l-2.5 1.5L7.5 18.5zM12 13l4.5 3.5L15 16.5l-2.5 1.5L12 13z"
                          />
                        </svg>
                        Demo
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Source Section */}
      <section className="py-24 md:py-32 bg-zinc-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
                Open Source Contributions
              </h2>
              <p className="text-zinc-400 leading-relaxed text-lg">
                I ship code that matters. From compiler internals to clinical genomics, I've contributed to projects used by thousands.
              </p>
            </div>

            <div className="space-y-6">
              {resumeData.openSource.map((os) => (
                <motion.div
                  key={os.name}
                  className="p-6 rounded-2xl bg-zinc-900/50 backdrop-blur-sm border border-zinc-800/20 hover:border-cyan-500/40 transition-all duration-300 group"
                  animate={{ opacity: [0, 1], y: [20, 0] }}
                  transition={{ duration: 0.8, delay: 0.1 * resumeData.openSource.indexOf(os) }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    {os.role && (
                      <span
                        className="px-2 py-1 rounded text-xs font-medium bg-cyan-600/20 text-cyan-400"
                      >
                        {os.role}
                      </span>
                    )}
                    <svg
                      className="w-5 h-5 text-zinc-500 transition-colors group-hover:text-cyan-400"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path
                        d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41zM19.78 11.53l-1.51 2.06.91 3.06-2.16.95.86-2.86-1.46-1.88L18.71 7.55l2.26 1.85-1.88 2.16-.96 2.29-.81-3.18-2.19.88-.86-2.86 1.47 1.88L10.89 5.07l-2.16 1.88.91-3.06-1.51-2.06L7.41 8.59zM18.36 17.77l-2.15-3.18L15.51 13l-1.66 2.34L13.18 17l-2.15 3.18 1.66 2.34 1.34 1.83L18.36 17.77zM17.56 9.98c-.28 0-.51-.23-.51-.51 0-.28.23-.51.51-.51.28 0 .51.23.51.51 0 .28-.23.51-.51.51zm1.96 5.41h1.42v2.88H19.53v-2.88h1.42v-1.46h-3.84v1.46z"
                      />
                    </svg>
                  </div>

                  <h3 className="text-xl font-medium mb-2">{os.name}</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-4">
                    {os.highlights[0]}
                  </p>

                  <div className="flex gap-2">
                    {os.repo && (
                      <a
                        href={os.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-3 py-1.5 rounded text-zinc-400 hover:text-cyan-400 transition-colors text-sm"
                        aria_label={`View ${os.name} on GitHub`}
                      >
                        <svg
                          className="w-4 h-4"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path
                            d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.3 8.207 11.387.599.111.793-.262.793-.575v2.218c-.597.417-1.188.768-1.987.94-.797.152-1.648.114-2.397.114-.794 0-1.533-.254-2.03-.567.221 .031.428.068.63.068.896 0 1.527.368 2.23.74.535.271.871.66.959 1.358-.143.272-.178.52-.178.83 0 .645.36 1.134.897 1.294-.678.489-1.297.658-2.023.658-2.191 0-3.285-.937-3.375-2.018.089 .015.173.023.258.023.644 0 1.062.357 2.052.811 2.577-.087 .086-.176.167-.176.251 0 .388.133.68.373.83-.21.375-.63.668-1.078.668-1.21 0-1.395-.57-1.58-1.298-.157-.457-.03-1.168.265-1.423.309-.263.65-.428 1.077-.428 1.569 0 2.438.89 2.618 2.128a11.81 11.81 0 0 1-.608 2.106c-.378.358-.887.53-1.468.53-.769 0-1.464-.225-1.987-.526v2.218c-.441.181-.861.283-1.24.283.689 0 1.275.37 1.588.74.314.37.6 1.01.6 1.853.094.847.096 1.696.01 2.547-.068.056-.138.11-.206.153-.071.042-.151.076-.239.076-.188 0-.378-.034-.558-.088.609-.128 1.07-.336 1.446-.678.376-.342.511-.851.37-1.349-.14-.498-.436-.866-.829-.967-.391-.1-.827-.15-1.195-.15-.696 0-1.279.248-1.637.588-.358.34-.678.678-.878.987-.2.318-.35.666-.35 1.044 0 .388.05.718.118.978.06.26.067.53.096.808.096.589 0 1.074-.3 1.525-.78.587-.508.897-1.208.897-2.085v-2.218c-.03-.533-.22-1.023-.533-1.378-.31-.355-.69-.56-1.136-.56-.869 0-1.532.375-1.82.81-.185.256-.352.507-.444.688l-.005.005c-.509.12-1.04.195-1.563.23-.523.035-.972.055-1.378.055-1.099 0-1.958-.413-2.509-1.197.55-.788.805-1.812.805-2.99 0-1.205-.6-2.167-1.568-2.547-.968-.387-1.695-.67-2.318-.783-.623-.113-1.219-.15-1.766-.15-.697 0-1.205.112-1.535.275-.33.163-.52.298-.66.363-.138.065-.28.095-.42.095-.469 0-.866-.123-1.19-.316-.329-.193-.575-.397-.754-.515-.03-.023-.05-.043-.06-.067.244-.202.388-.39.485-.57.071-.127.107-.247.119-.346.032-.168.017-.33-.01-.464-.088-.203-.442-.464-.608-.668-.895-.102-.135-.176-.258-.176-.419 0-.315.05-.57.12-.77.07-.2.145-.33.254-.39.12-.104.213-.14.303-.14.293 0 .552.11.76.275.27.225.42.42.55.54.31.28.54.45.71.53.34.16.61.31.81.41.3.17.48.48.55.79.1.55.12 1.328.18 2.237.18 1.028 0 1.826-.23 2.418-.65.592-.42.93-1.01.93-1.767 0-.698-.17-1.293-.436-1.787-.266-.495-.675-.783-.977-.885-.303-.097-.55-.15-.77-.15-.294 0-.55.08-.73.215-.3.25-.51.47-.64.63-.26.31-.53.55-.69.77z"
                          />
                        </svg>
                        {os.repo.split('/')[2] || os.repo}
                      </a>
                    )}

                    {os.pr && (
                      <a
                        href={os.pr}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-3 py-1.5 rounded text-zinc-400 hover:text-cyan-400 transition-colors text-sm"
                        aria_label={`View PR ${os.pr} for ${os.name}`}
                      >
                        <svg
                          className="w-4 h-4"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path
                            d="M8 16c-1.657 0-3-1.343-3-3 0-1.657.888-3 3-3h4.59L19 9.18l-1.28-1.7c-.16-.22-.43-.32-.69-.32-.26 0-.52.09-.73.26L15.59l1.75 2.5L15 15H8c-1.657 0-3-1.343-3-3 0-1.657.888-3 3h3.05l.91-1.35c-.26-1.053.067-2.167.893-2.85.828-.688 2.01-.88 2.86-.59l.94.63.88-.56c.156-.117.31-.18.48-.18.26 0 .52.09.73.26L10.36l1.75-2.5L10 15H3c-1.657 0-3-1.343-3-3 0-1.657.888-3 3h3.5l.85 1.35c-.16 1.03.53 2.127.893 2.85l.95.66.89-.56c.156-.117.31-.18.48-.18.26 0 .52.09.73.26l1.77 2.5L13 19c1.1 0 2-.89 2-2s-.9-2-2-2zM12 5.38l-1.75 2.5L7 15h1.53l.64-1.51 1.37 2.09c.38.58.74 1.18.97 1.67.22.49.37.88.37 1.53 0 .65-.15 1.08-.45 1.33-.54.25-.09.33-.1.43-.08l.74 1.08c-.026.3-.05.59-.05.88 0 .29.07.55.12.78.07.29 0 .55-.07.78-.07.24 0 .48.06.65.15.31.28.54.56.66.91.12.28.18.48.25.56.07.08.04.15.05.22.01.07-.02.13-.05.18-.1.09-.05.18-.13.17-.13.05-.0.1-.05.14-.08.07-.04.12-.09.12-.18 0-.15-.05-.18-.13-.09-.05-.17-.07-.24-.07-.16 0-.28.06-.34.15-.06.09-.12.16-.15.22-.03.06-.05.1-.05.14 0 .33.06.57.12.77.06.25 0 .45.07.58.18.13.11.2.23.22.36.01.13.02.25.03.35.06.1.11.16.2.18.29.05.09.08.17.08.23.01.05-.02.1-.06.13-.1.03-.03.05-.07.06-.11.02-.05.03-.08.05-.11.01-.03.03-.05.04-.08.02-.04.03-.08.03-.12 0-.24.03-.32.06-.08.03-.13.07-.16.12-.03.05-.05.1-.05.15v.06c0 .33.06.58.12.74.06.16.15.32.24.43.09.11.15.22.19.33.04.11.07.2.09.31-.02.08-.08.13-.15.15-.08.02-.16.03-.25.02-.13 0-.25 0-.37 0-.06 0-.12 0-.17 0l-.01-.02c-.384 0-.678-.12-1.026-.35-.24-.13-.38-.29-.433-.44-.05-.15-.073-.3-.073-.46 0-.16.013-.3.048-.43.037-.13.086-.26.13-.37.054-.11.089-.23.113-.33.024-.1.036-.18.04-.26.01-.08.01-.15.01-.22.01-.06 0-.11 0-.16 0l-.01-.03c-.376 0-.698-.13-.863-.35-.165-.216-.25-2.805.015-3.03.08.04.113.08.09.123.033.025.07.05.1.08.07.08.13.07.17 0 .09-.01.15-.05.2-.04.06-.09.11-.13.13-.036.06-.07.1-.08.13-.008.03-.01.06-.01.09-.007.03-.01.05-.01.08-.01.04 0 .07.01.09.02.03.02.06.04.08.06.09.03.02.05.05.08.06.11.04.13.05.13.06.09.06.1.01.15.01.16.02.19.03.38.05.68.1.11.03.17.05.19.06.07.04.13.04.18.03.05.01.1.0.2.0.3-.01.3-.03.03-.05.05-.09.07-.1.06-.18.05-.12.02-.23.03-.31.05-.08.08-.15.14-.18.27-.06.34-.06.52-.02.59.06.07.1.1.14.14.11.04.17.06.2.04.05.01.08.01.09.01.04.0.08.0.1.0.13.01.03.02.04.04.05.09.04.14.03.12.03.14.05.09.02.12.01.18.0.05.0.1-.01.14-.02.05-.02.09-.04.13-.07.09-.05.08.01.13.04.2.16.36.25.42.6.06.06.11.08.15.08.11 0 2.057-.32 2.58-1.03.53-.71.83-1.43 1.19-2.22.36-.79.69-1.66 1.02-2.6.35-1.02.66-2.16 1.02-3.4.36-1.23.69-2.51 1.02-3.79.32-1.28.52-2.65 1.02-3.96.51-1.31.97-2.53 1.53-3.71.55-1.17 1.04-2.35 1.52-3.52.48-1.17.77-2.39.87-3.63.1-1.24.05-2.51.05-3.78 0-1.28-.05-2.51-.15-3.73-.1-.12-.21-.19-.3-.24-.08-.05-.14-.07-.2-.07-.06 0-.11.01-.15.02-.04.01-.07.03-.1.05-.03.02-.04-.04-.05-.06-.01-.02-.01-.03-.01-.06 0-.03.01-.05.01-.07.007-.03.01-.05.01-.08 0-.04 0-.08 0-.12 0-.24.02-.3.05-.35.1-.05.07-.08.08-.14.04-.05.07-.09.08-.16.01-.07.02-.13.02-.22 0-.07 0-.12 0-.16.01-.03.02-.06.03-.08.01-.02.02-.04.03-.06.02-.03.04-.05.05-.07.03-.03.05-.06.06-.08.02-.03.03-.06.04-.07.01-.01.01-.02.02-.04.01-.02.02-.05.03-.07.04-.03.04-.06.05-.08.03-.05.05-.1.07-.14.05-.04.08-.09.1-.15.02-.06.03-.12.03-.19 0-.19.03-.3.06-.21.05-.33.16-.36.33-.03.16-.11.29-.22.37-.1.08-.2.09-.3.02-.1-.02-.17-.02-.24 0-.06.01-.1.01-.15 0-.06 0-.1.02-.13.03-.08.04-.1.08-.11.04-.007.09-.007.1.007.23 0 .33.08.52.22.66.14.14.28.28.42.42.14.14.27.28.4.42.13.14.24.26.31.34.3.3 1.26.3 2.47.08 1.2-.86 1.76-1.95 1.92-3.31.08-.26.07-.54.05-.81-.02-.28-.12-.51-.27-.66-.15-.15-.28-.32-.38-.46-.09-.13-.14-.27-.14-.42 0-.25.05-.48.12-.68.07-.2.14-.35.27-.46.13-.11.27-.2.4-.2.12-.01.25-.02.36-.04.1.03.17.05.24.08.54.3 1.05 1.02 1.84 2.23 2.17 3.84.3.9.45 1.88.45 2.94 0 1.18-.3 2.29-.84 3.24-.54.95-1.2 1.66-2.1 2.3-.9.64-1.6 1.08-2.6 1.26-.69.119-1.39.125-2.1.107-.71-.02-1.38-.145-1.97-.355-.59-.21-1.13-.43-1.62-.67-.49-.24-.87-.51-1.08-.82-.2-.3-.34-.65-.34-1.09 0-.44.13-.85.35-1.19.22-.34.48-.58.68-.76.19-.18.33-.34.43-.47.38-.42.61-.83.71-1.3.1-.68.09-1.35.09-2.05 0-.7 0-1.29-.17-1.73-.17-.44-.31-.78-.62-1.02-.31-.24-.54-.48-.75-.7-.2-.21-.3-.39-.38-.55.01-.03.02-.05.03-.08.02-.06.03-.11.03-.16l.003-.003c.409-.364.613-.75 1.029-1.136.188-.157.27-.336.27-.537 0-.201-.082-.378-.216-.532-.134-.154-.286-.28-.456-.38-.17-.1-.27-.2-.32-.26-.05-.06-.09-.11-.13-.17-.04-.06-.06-.12-.08-.18-.02-.06-.02-.12-.03-.18.01-.06.06-.11.09-.16.05-.07.08-.14.09-.23.02-.12.01-.24.01-.34 0-.21 0-.39 0-.58.01-.25.04-.46.1-.65.06-.18.12-.35.18-.53.06-.18.08-.37.08-.57 0-1.13.43-2.07 1.28-2.65.85-.58 1.89-.93 3.17-1.04.25-.01.48-.01.71-.01.4.0 1.04.32 1.86.94 2.53 1.16 1.2 2.54 1.98 4.04 1.98.7 0 1.35-.17 1.93-.48.58-.31.99-.77.99-1.42 0-.65-.3-1.19-.88-1.34-.58-.15-.99-.46-1.39-.77-.39-.31-.68-.66-.88-.96-.2-.3-.32-.64-.32-1.06 0-.41.1-1.1.31-1.88.21-.78.44-1.56.67-2.34.23-.78.45-1.55.68-2.3.23-.75.43-1.45.63-2.09.19-.64.29-1.27.35-1.87.06-.6-.05-1.17-.18-1.61-.13-.04-.25-.06-.35-.08-.1-.02-.18-.03-.26-.05-.08-.02-.15-.05-.21-.08-.06-.02-.1-.04-.13-.06-.03-.02-.04-.06-.04-.09 0-.04.01-.07.01-.1.01-.06.01-.1.01-.15 0-.1.02-.13.04-.1.08-.17.14-.22.25-.09.07-.12.12-.13.18 0 .1.05.18.13.24.08.07.17.09.27.07.26 0 .46.03.63.07.4.08.7.2 1.04.4.3.14.56.2 .8.33.25.12.43.26.57.42.21.23.32.47.32.74 0 1.43.35 2.62.94 3.56.59.95 1.38 1.82 2.34 2.23.96.41 1.92.66 2.88.76.96.1 1.94.09 2.92.02.9.01 1.8.02 2.7.02.82 0 1.58-.1 2.26-.29.68-.18.97-.44 1.18-.74.2-.3.3-1.11.13-2.22.19-2.07.32-4.3.54-6.5.22-2.2.36-4.5.36-6.85 0-2.26-.14-4.46-.4-6.53-.26-.2-5.06-1.2-7.05-2.85-.56-.89-1.09-1.79-1.68-2.69-.55-.9-1.15-1.83-1.71-2.73-.55-.9-1.06-1.86-1.58-2.82-.51-.95-1.07-2.06-1.68-3.22-.6-1.15-1.16-2.28-1.64-3.35-.43-1.07-.85-2.16-1.2-3.27-.35-.11-.7-.17-.98-.2-.28-.03-.56-.05-.83-.08-.27-.03-.54-.06-.8-.08-.24-.02-.46-.04-.66-.08-.2-.04-.37-.08-.48-.15-.11-.07-.2-.1-.3-.14-.1-.04-.16-.07-.23-.11-.07-.04-.12-.08-.17-.12-.06-.04-.08-.1-.08-.16 0-.09.01-.17.03-.24.02-.07.05-.13.09-.17.04-.05.08-.08.1.07.01.01.01.02.01.04 0 .07.01.1.02.13.01.06 0 .1 0 .15 0.06l.03.06c.591.097 1.232.105 1.863.014.376-.047.708-.156.986-.33.125-.068.233-.131.328-.186.095-.055.176-.101.244-.136.056-.028.108-.054.158-.084.047-.027.085-.05.116-.074.032-.024.053-.05.066-.08.013-.03.02-.05.02-.07 0-.02 0-.03 0-.05.003-.01.005-.01.007-.01.002 0 0 0 0 0.01l.005.015c.353.95.54 1.96.54 3.03 0 1.517-.65 2.866-1.807 3.873-.55.514-1.153.77-1.807.77-.654 0-1.243-.256-1.716-.73-.533-.537-.788-1.216-.788-1.985 0-.769.316-1.45.937-1.89.621-.44.96-.73 1.24-1.11.28-.38.47-.78.58-1.21.11-.43.18-.79.18-1.26 0-.47-.18-.88-.5-1.23-.32-.35-.69-.63-1.07-.87-.38-.24-.64-.55-.82-.88-.18-.33-.27-.67-.27-1.04 0-.39.1-1.13.3-2.01.2-.88.42-1.77.63-2.66.2-.87.38-1.74.55-2.61.17-.87.23-1.81.23-2.85 0-1.05-.07-2.08-.2-3.08-.13-1.01-.3-1.98-.51-2.91-.2-.98-.46-1.94-.73-2.86-.27-.92-.56-1.84-.87-2.73-.32-.88-.63-1.78-.95-2.67-.32-.89-1.41-1.79-2.59-2.68-.3-.25-.59-.37-.86-.46-.27-.09-.53-.12-.78-.14-.25-.02-.47-.04-.67-.08-.2-.04-.37-.07-.48-.12-.11-.08-.17-.1-.23-.12-.05-.01-.08-.01-.11-.01-.06 0-.09.01-.13.03-.04.02-.06.05-.07.08-.01.03.02.05.04.08.01.03.02.06.04.08.03.01.03.03.07.04.09.02.03.03.04.03.06.005.02.008.04.008.06 0 .03 0 .05 0 .07.005.01.01.01.01.03 0 .01 0 .02 0 .03 0 0 0 0 0.01z"
                          />
                        </svg>
                        GitHub
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-24 md:py-32 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {resumeData.achievements.map((achievement, i) => (
              <motion.div
                key={achievement}
                className="p-6 rounded-2xl bg-zinc-800/50 backdrop-blur-sm border border-zinc-700/30 text-center transform hover:scale-105 transition-all duration-300 group"
                animate={{ opacity: [0, 1], y: [30, 0] }}
                transition={{ duration: 0.8, delay: 0.1 * i }}
              >
                <span
                  className="text-4xl md:text-5xl text-cyan-500 group-hover:text-zinc-400 transition-colors"
                >
                  {i + 1}
                </span>
                <h4 className="text-xl font-medium mt-4">{achievement}</h4>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-zinc-900 text-zinc-500 text-center border-t border-zinc-800/20">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-zinc-400 text-sm">
            Built with ❤️ by {resumeData.name} • {new Date().getFullYear()}
          </p>
          <div className="mt-4 gap-4">
            <a
              href={resumeData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-cyan-400 transition-colors text-sm"
            >
              GitHub
            </a>
            <a
              href={resumeData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-cyan-400 transition-colors text-sm"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>

      {/* Custom Animations */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scale-in {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.1); }
        }
        .animate-fadeInUp { animation: fadeInUp 0.8s ease-out forwards; }
        .animate-fadeIn { animation: fadeIn 0.6s ease-out forwards; }
        .animate-scale-in { animation: scale-in 0.5s ease-out forwards; }
        .animate-float { animation: float 3s ease-in-out infinite; }
        .animate-bounce { animation: bounce 2s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulse-slow 3s ease-in-out infinite; }
        .slow { animation-duration: 3s; }
      `}</style>
    </div>
  );
}
