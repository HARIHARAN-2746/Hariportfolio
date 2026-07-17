"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { ShieldCheck, Rocket, Zap, Users, Brain, Target, Lock, TrendingUp } from "lucide-react";

const traits = [
  { title: "Leadership Experience", icon: Target },
  { title: "Startup Mindset", icon: Rocket },
  { title: "Secure Development", icon: Lock },
  { title: "Problem Solving", icon: Brain },
  { title: "Full Stack Development", icon: Zap },
  { title: "Cyber Security Knowledge", icon: ShieldCheck },
  { title: "Fast Learner", icon: TrendingUp },
  { title: "Innovation Driven", icon: Users },
];

export function WhyMe() {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <h2 className="font-sans text-3xl lg:text-4xl font-bold text-center mb-12">
          Why <span className="text-gradient">Choose Me</span>
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {traits.map((trait, idx) => {
            const Icon = trait.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.4 }}
              >
                <GlassCard className="h-full flex items-center gap-3 p-4 group hover:-translate-y-1">
                  <Icon size={20} className="text-secondary group-hover:text-primary transition-colors" />
                  <span className="font-medium text-white text-sm">
                    {trait.title}
                  </span>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
