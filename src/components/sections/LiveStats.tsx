"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";

const stats = [
  { value: "3+", label: "Years of Engineering" },
  { value: "1", label: "Startup Leadership Role" },
  { value: "4+", label: "Professional Roles" },
  { value: "10+", label: "Projects Completed" },
  { value: "100%", label: "Dedication" },
];

export function LiveStats() {
  return (
    <section className="py-12 border-y border-white/5 bg-[#050816]/50">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
            >
              <GlassCard className="text-center p-6 border-white/5 bg-white/[0.02] hover:bg-white/[0.05] shadow-none h-full flex flex-col justify-center">
                <div className="text-3xl md:text-4xl font-sans font-bold text-white mb-2">{stat.value}</div>
                <div className="text-xs md:text-sm text-muted uppercase tracking-widest">{stat.label}</div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
