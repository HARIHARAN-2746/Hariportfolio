"use client";

import { motion } from "framer-motion";
import { TagPill } from "@/components/ui/TagPill";
import { GlassCard } from "@/components/ui/GlassCard";
import { CheckCircle2, Briefcase } from "lucide-react";

const roles = [
  {
    title: "Chief Operating Officer (COO)",
    responsibilities: [
      "Startup Operations",
      "Business Strategy",
      "Project Management",
      "Team Leadership",
      "Product Planning",
      "Client Communication",
      "Business Development"
    ]
  },
  {
    title: "Full Stack Developer",
    responsibilities: [
      "Frontend Development",
      "Backend Development",
      "REST APIs",
      "Authentication",
      "Database Integration",
      "Performance Optimization",
      "Responsive Design"
    ]
  },
  {
    title: "Event Coordinator",
    responsibilities: [
      "Technical Events",
      "Workshop Planning",
      "Community Building",
      "Startup Events",
      "Team Coordination",
      "Partnership Management"
    ]
  }
];

export function Experience() {
  return (
    <section id="experience" className="py-24 bg-[#050816]/30">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="flex flex-col items-center mb-16">
          <TagPill>Experience</TagPill>
          <h2 className="font-sans text-4xl lg:text-5xl font-bold text-center">
            Professional <span className="text-gradient">Journey</span>
          </h2>
        </div>

        <div className="relative">
          {/* Timeline Rail */}
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-secondary/30 to-transparent" />

          <div className="flex flex-col gap-12">
            {/* Company Header */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative pl-8 md:pl-24"
            >
              {/* Timeline Node */}
              <div className="absolute left-[-5px] md:left-[27px] top-2 w-3 h-3 rounded-full bg-primary shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
              
              <div className="flex items-center gap-4 mb-2">
                <div className="p-3 bg-white/5 border border-white/10 rounded-xl">
                  <Briefcase className="text-primary" size={24} />
                </div>
                <div>
                  <h3 className="font-sans text-3xl font-bold text-white">DenveX</h3>
                  <p className="text-muted font-mono text-sm tracking-wide">Tech Startup</p>
                </div>
              </div>
            </motion.div>

            {/* Roles */}
            {roles.map((role, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="relative pl-8 md:pl-24"
              >
                {/* Timeline Connector */}
                <div className="absolute left-0 md:left-8 top-8 w-8 md:w-16 h-px bg-white/10" />
                
                <GlassCard className="group">
                  <h4 className="font-sans text-xl font-bold text-white group-hover:text-primary transition-colors mb-6 border-b border-white/10 pb-4 inline-block">
                    {role.title}
                  </h4>

                  <ul className="grid sm:grid-cols-2 gap-3">
                    {role.responsibilities.map((task, tIdx) => (
                      <motion.li
                        key={tIdx}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 + (tIdx * 0.05) }}
                        className="flex items-start gap-3"
                      >
                        <CheckCircle2 className="text-primary/80 shrink-0 mt-0.5" size={16} />
                        <span className="text-muted leading-relaxed text-sm">{task}</span>
                      </motion.li>
                    ))}
                  </ul>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
