"use client";

import { motion } from "framer-motion";
import { TagPill } from "@/components/ui/TagPill";
import { GlassCard } from "@/components/ui/GlassCard";
import { ShieldAlert, Target, Zap, Rocket, Users } from "lucide-react";

const features = [
  { icon: Target, text: "Leadership" },
  { icon: Zap, text: "Innovation" },
  { icon: ShieldAlert, text: "Cyber Security" },
  { icon: Rocket, text: "Startup Mindset" },
  { icon: Users, text: "Team Collaboration" },
];

export function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col items-center mb-16">
          <TagPill>About Me</TagPill>
          <h2 className="font-sans text-4xl lg:text-5xl font-bold text-center">
            Bridging <span className="text-gradient">Engineering & Strategy</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="prose prose-invert text-muted max-w-none"
          >
            <p className="text-lg leading-relaxed mb-6">
              I am currently pursuing my Bachelor's degree in <strong className="text-white">Cyber Security</strong> at Saveetha Engineering College while working at DenveX as the Chief Operating Officer, Full Stack Developer, and Event Coordinator.
            </p>
            <p className="text-lg leading-relaxed mb-6">
              My responsibilities include leading startup operations, coordinating technical teams, managing projects, developing scalable web applications, organizing events, and driving innovation within the company.
            </p>
            <p className="text-lg leading-relaxed">
              I am passionate about cybersecurity, software engineering, artificial intelligence, startup ecosystems, and continuous learning.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <GlassCard key={idx} className={`p-5 flex items-center gap-3 ${idx === features.length - 1 ? "col-span-2 justify-center" : ""}`}>
                  <div className="p-2 rounded bg-primary/20 text-primary">
                    <Icon size={20} />
                  </div>
                  <span className="font-medium text-white">{feature.text}</span>
                </GlassCard>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
