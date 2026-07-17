"use client";

import { motion } from "framer-motion";
import { TagPill } from "@/components/ui/TagPill";
import { GlassCard } from "@/components/ui/GlassCard";
import { GradientButton } from "@/components/ui/GradientButton";
import { ExternalLink, GitBranch } from "lucide-react";

const projects = [
  {
    title: "DenveX Official Website",
    description: "Developed and maintained the official company website with modern frontend, backend integration, responsive design, and optimized performance.",
    tech: ["React", "Node.js", "MongoDB"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    title: "Portfolio Website",
    description: "Designed and developed a modern responsive portfolio showcasing skills, achievements, and professional experience with high-end animations.",
    tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    title: "Startup Management Dashboard",
    description: "Admin dashboard to manage startup operations, clients, projects, and internal workflow with real-time data visualization.",
    tech: ["React", "Node.js", "Express.js", "MongoDB"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    title: "Event Management System",
    description: "Web application for managing event registrations, participant tracking, automated ticketing, and scheduling.",
    tech: ["React", "Node.js", "MySQL"],
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
    liveUrl: "#",
    githubUrl: "#"
  }
];

export default function Projects() {
  return (
    <main className="container mx-auto px-6 max-w-7xl">
      <div className="flex flex-col items-center mb-16">
        <TagPill>Projects</TagPill>
        <h1 className="font-display text-4xl lg:text-5xl font-bold text-center">
          Featured <span className="text-crimson">Work</span>
        </h1>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, duration: 0.6 }}
            className="group perspective"
          >
            <GlassCard className="h-full flex flex-col p-0 overflow-hidden border-white/5 hover:border-crimson/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_10px_40px_-10px_rgba(225,29,46,0.3)]">
              {/* Project Image */}
              <div className="relative h-64 overflow-hidden bg-black/50">
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] to-transparent z-10" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
                />
              </div>

              {/* Project Info */}
              <div className="p-8 flex flex-col flex-grow relative z-20 -mt-20">
                <h3 className="font-display text-2xl font-bold text-white mb-3">
                  {project.title}
                </h3>
                
                {/* Tech Chips */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-1 text-xs font-mono bg-white/10 border border-white/10 rounded text-muted"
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
                    href={project.liveUrl}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded bg-white/5 border border-white/10 text-white font-medium hover:bg-gradient-to-r hover:from-blue hover:to-purple hover:border-transparent transition-all group/btn"
                  >
                    <ExternalLink size={16} className="text-muted group-hover/btn:text-white transition-colors" />
                    <span>View Project</span>
                  </a>
                  <a
                    href={project.githubUrl}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 transition-all"
                  >
                    <GitBranch size={16} className="text-muted" />
                    <span>Source Code</span>
                  </a>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </main>
  );
}
