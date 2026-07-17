"use client";

import { motion } from "framer-motion";
import { TagPill } from "@/components/ui/TagPill";
import { GlassCard } from "@/components/ui/GlassCard";
import { ExternalLink } from "lucide-react";
import { Github } from "@/components/ui/Icons";

const projects = [
  {
    title: "DenveX Official Website",
    description: "Designed and developed the official website for DenveX with responsive frontend, backend integration, authentication, optimized performance, and modern UI.",
    tech: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
  },
  {
    title: "Startup Management Dashboard",
    description: "Developed an internal dashboard for project management, client tracking, startup operations, analytics, and workflow management.",
    tech: ["React", "Express.js", "Node.js", "MySQL"],
  },
  {
    title: "Event Management Platform",
    description: "Developed a platform for managing registrations, technical workshops, participant tracking, scheduling, and event analytics.",
    tech: ["Next.js", "React", "MongoDB"],
  },
  {
    title: "Personal Portfolio",
    description: "Designed a premium portfolio website showcasing leadership, development experience, and technical expertise.",
    tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-24 bg-[#050816]/30">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col items-center mb-16">
          <TagPill>Projects</TagPill>
          <h2 className="font-sans text-4xl lg:text-5xl font-bold text-center">
            Featured <span className="text-gradient">Work</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="group perspective h-full"
            >
              <GlassCard className="h-full flex flex-col hover:-translate-y-2 hover:shadow-[0_10px_40px_-10px_rgba(59,130,246,0.2)]">
                <h3 className="font-sans text-2xl font-bold text-white mb-3">
                  {project.title}
                </h3>
                
                {/* Tech Chips */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-1 text-xs font-mono bg-primary/10 border border-primary/20 rounded text-accent"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <p className="text-muted leading-relaxed mb-8 flex-grow">
                  {project.description}
                </p>

                {/* Action Buttons */}
                <div className="flex gap-4 mt-auto">
                  <a
                    href="#"
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded bg-white/5 border border-white/10 text-white font-medium hover:bg-gradient-to-r hover:from-primary hover:to-secondary hover:border-transparent transition-all group/btn"
                  >
                    <ExternalLink size={16} className="text-muted group-hover/btn:text-white transition-colors" />
                    <span>Live Demo</span>
                  </a>
                  <a
                    href="#"
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 transition-all"
                  >
                    <Github size={16} className="text-muted" />
                    <span>GitHub</span>
                  </a>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
