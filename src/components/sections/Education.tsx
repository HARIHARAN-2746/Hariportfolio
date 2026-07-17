"use client";

import { motion } from "framer-motion";
import { TagPill } from "@/components/ui/TagPill";
import { GlassCard } from "@/components/ui/GlassCard";
import { GraduationCap, ShieldAlert } from "lucide-react";

export function Education() {
  return (
    <section id="education" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="flex flex-col items-center mb-16">
          <TagPill>Education</TagPill>
          <h2 className="font-sans text-4xl lg:text-5xl font-bold text-center">
            Academic <span className="text-gradient">Background</span>
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <GlassCard className="relative overflow-hidden p-8 md:p-12 flex flex-col md:flex-row items-center md:items-start gap-8">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-primary/10 to-secondary/10 blur-3xl rounded-full" />
            
            <div className="p-4 bg-primary/20 rounded-2xl text-primary shrink-0 z-10">
              <GraduationCap size={48} />
            </div>

            <div className="relative z-10 text-center md:text-left flex-grow">
              <h3 className="font-sans text-2xl md:text-3xl font-bold text-white mb-2">
                Saveetha Engineering College
              </h3>
              <p className="text-lg md:text-xl text-primary font-medium mb-4 flex items-center justify-center md:justify-start gap-2">
                Bachelor of Engineering <ShieldAlert size={20} className="text-secondary" /> Cyber Security
              </p>
              
              <div className="inline-block px-4 py-1.5 bg-secondary/20 border border-secondary/30 rounded-full text-secondary font-bold tracking-wider mb-6">
                Current Status: Third Year
              </div>

              <p className="text-muted leading-relaxed italic border-l-2 border-primary pl-4 mx-auto md:mx-0 max-w-2xl text-left">
                "Specializing in Cyber Security to build resilient, secure systems while mastering modern software engineering practices."
              </p>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
