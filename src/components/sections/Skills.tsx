"use client";

import { motion } from "framer-motion";
import { TagPill } from "@/components/ui/TagPill";
import { GlassCard } from "@/components/ui/GlassCard";
import { Code2, MonitorSmartphone, Server, Database, ShieldAlert, Wrench, Users, Terminal } from "lucide-react";
import { Github } from "@/components/ui/Icons";

const skillCategories = [
  {
    title: "Programming Languages",
    icon: Code2,
    skills: ["C", "Python", "Java", "JavaScript"]
  },
  {
    title: "Frontend",
    icon: MonitorSmartphone,
    skills: ["HTML5", "CSS3", "React", "Next.js", "Tailwind CSS", "Bootstrap"]
  },
  {
    title: "Backend",
    icon: Server,
    skills: ["Node.js", "Express.js", "REST API"]
  },
  {
    title: "Database",
    icon: Database,
    skills: ["MongoDB", "MySQL", "DBMS"]
  },
  {
    title: "Cyber Security",
    icon: ShieldAlert,
    skills: ["Network Security", "Web Security", "Secure Coding", "OWASP Basics", "Authentication"]
  },
  {
    title: "Tools",
    icon: Wrench,
    skills: ["Git", "GitHub", "VS Code", "Postman", "Figma"]
  },
  {
    title: "Soft Skills",
    icon: Users,
    skills: ["Leadership", "Communication", "Project Management", "Critical Thinking", "Problem Solving", "Event Management"]
  }
];

export function Skills() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col items-center mb-16">
          <TagPill>Skills</TagPill>
          <h2 className="font-sans text-4xl lg:text-5xl font-bold text-center">
            Technical <span className="text-gradient">Arsenal</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
              >
                <GlassCard className="h-full">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-secondary/20 rounded-lg text-secondary">
                      <Icon size={24} />
                    </div>
                    <h3 className="font-bold text-lg text-white">{category.title}</h3>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-sm text-muted font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
