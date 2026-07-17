"use client";

import { motion } from "framer-motion";
import { TagPill } from "@/components/ui/TagPill";
import { GlassCard } from "@/components/ui/GlassCard";
import { Code2, MonitorSmartphone, Server, Database, BrainCircuit, Wrench, Users, GitBranch, PenTool, Terminal } from "lucide-react";

const skillCategories = [
  {
    title: "Programming Languages",
    icon: Code2,
    skills: [
      { name: "C", progress: 85 },
      { name: "Python", progress: 90 },
      { name: "Java", progress: 80 },
      { name: "JavaScript", progress: 95 },
    ]
  },
  {
    title: "Frontend Development",
    icon: MonitorSmartphone,
    skills: [
      { name: "React", progress: 95 },
      { name: "HTML5 & CSS3", progress: 90 },
      { name: "Tailwind CSS", progress: 95 },
      { name: "Bootstrap", progress: 85 },
    ]
  },
  {
    title: "Backend Development",
    icon: Server,
    skills: [
      { name: "Node.js", progress: 85 },
      { name: "Express.js", progress: 85 },
    ]
  },
  {
    title: "Database Management",
    icon: Database,
    skills: [
      { name: "MongoDB", progress: 80 },
      { name: "MySQL", progress: 85 },
      { name: "DBMS Concepts", progress: 90 },
    ]
  },
  {
    title: "CS Fundamentals",
    icon: BrainCircuit,
    skills: [
      { name: "Data Structures", progress: 85 },
      { name: "Object-Oriented Prog.", progress: 90 },
    ]
  },
  {
    title: "Soft Skills",
    icon: Users,
    skills: [
      { name: "Leadership", progress: 95 },
      { name: "Communication", progress: 90 },
      { name: "Event Management", progress: 95 },
      { name: "Team Collaboration", progress: 90 },
      { name: "Strategic Planning", progress: 85 },
    ]
  }
];

const softwareTools = [
  { name: "Git", icon: Terminal, dots: 5 },
  { name: "GitHub", icon: GitBranch, dots: 5 },
  { name: "VS Code", icon: Code2, dots: 5 },
  { name: "Figma", icon: PenTool, dots: 4 },
  { name: "Postman", icon: Server, dots: 4 },
];

export default function Skills() {
  return (
    <main className="container mx-auto px-6 max-w-6xl">
      <div className="flex flex-col items-center mb-12">
        <TagPill>Skills</TagPill>
        <h1 className="font-display text-4xl lg:text-5xl font-bold text-center">
          My Technical <span className="text-crimson">Arsenal</span>
        </h1>
      </div>

      {/* Tech Stack Callout Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full bg-gradient-to-r from-blue/10 via-purple/10 to-crimson/10 border border-white/10 rounded-2xl p-6 mb-16 text-center backdrop-blur-sm"
      >
        <p className="font-mono text-sm md:text-base text-white/80 tracking-wide">
          React <span className="text-crimson mx-2">·</span> 
          Next.js <span className="text-crimson mx-2">·</span> 
          Tailwind CSS <span className="text-crimson mx-2">·</span> 
          Framer Motion <span className="text-crimson mx-2">·</span> 
          Node.js <span className="text-crimson mx-2">·</span> 
          Express.js <span className="text-crimson mx-2">·</span> 
          MongoDB <span className="text-crimson mx-2">·</span> 
          Vercel
        </p>
      </motion.div>

      {/* Skill Categories Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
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
                  <div className="p-2 bg-crimson/20 rounded-lg text-crimson">
                    <Icon size={24} />
                  </div>
                  <h3 className="font-bold text-lg text-white">{category.title}</h3>
                </div>
                
                <div className="flex flex-col gap-4">
                  {category.skills.map((skill, sIdx) => (
                    <div key={sIdx}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted">{skill.name}</span>
                        <span className="text-white font-mono">{skill.progress}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.progress}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.2 + (sIdx * 0.1) }}
                          className="h-full bg-gradient-to-r from-blue to-purple rounded-full"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>

      {/* Software Tools Dock */}
      <div className="flex flex-col items-center">
        <h3 className="font-display text-2xl font-bold text-white mb-8 border-b border-white/10 pb-2">
          Tools & Softwares
        </h3>
        
        <div className="flex flex-wrap justify-center gap-8 md:gap-16">
          {softwareTools.map((tool, idx) => {
            const Icon = tool.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="flex flex-col items-center gap-4 group"
              >
                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-muted group-hover:text-crimson group-hover:border-crimson/50 group-hover:bg-crimson/10 transition-all shadow-lg">
                  <Icon size={32} />
                </div>
                <div className="flex gap-1.5">
                  {[...Array(5)].map((_, dotIdx) => (
                    <div
                      key={dotIdx}
                      className={`w-2 h-2 rounded-full ${dotIdx < tool.dots ? "bg-white" : "bg-white/20 border border-white/10"}`}
                    />
                  ))}
                </div>
                <span className="text-xs font-mono text-muted group-hover:text-white transition-colors">{tool.name}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
