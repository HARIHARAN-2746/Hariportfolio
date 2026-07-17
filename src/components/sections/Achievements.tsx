"use client";

import { motion } from "framer-motion";
import { TagPill } from "@/components/ui/TagPill";
import { GlassCard } from "@/components/ui/GlassCard";
import { ShieldCheck, Rocket, Code2, CalendarDays, BrainCircuit, Users } from "lucide-react";

const achievements = [
  { title: "Chief Operating Officer at DenveX", icon: Rocket },
  { title: "Full Stack Developer", icon: Code2 },
  { title: "Event Coordinator", icon: CalendarDays },
  { title: "Cyber Security Student", icon: ShieldCheck },
  { title: "Startup Leadership", icon: Users },
  { title: "Continuous Learner", icon: BrainCircuit },
];

export function Achievements() {
  return (
    <section id="achievements" className="py-24 bg-[#050816]/30">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col items-center mb-16">
          <TagPill>Achievements</TagPill>
          <h2 className="font-sans text-4xl lg:text-5xl font-bold text-center">
            Milestones & <span className="text-gradient">Impact</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {achievements.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
              >
                <GlassCard className="h-full flex flex-col items-center justify-center text-center p-6 group hover:border-primary/50">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10 mb-4 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300 text-primary">
                    <Icon size={28} />
                  </div>
                  <h3 className="font-sans font-bold text-white">
                    {item.title}
                  </h3>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
