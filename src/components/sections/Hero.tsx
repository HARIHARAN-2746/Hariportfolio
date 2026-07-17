"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GradientButton } from "@/components/ui/GradientButton";
import { Mail, Code2, Database, Shield, Server } from "lucide-react";
import { Github, Linkedin, Instagram } from "@/components/ui/Icons";
import { TagPill } from "@/components/ui/TagPill";

const roles = [
  "COO @ DenveX",
  "Full Stack Developer",
  "Event Coordinator",
  "Startup Builder",
  "Cyber Security Enthusiast"
];

const floatingIcons = [
  { icon: Code2, x: -30, y: -40, delay: 0 },
  { icon: Shield, x: 40, y: -20, delay: 0.2 },
  { icon: Database, x: -40, y: 30, delay: 0.4 },
  { icon: Server, x: 30, y: 40, delay: 0.6 }
];

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] -z-10 animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-secondary/20 rounded-full blur-[100px] -z-10 animate-pulse-slow" style={{ animationDelay: "2s" }} />

      <div className="container mx-auto px-6 max-w-7xl grid lg:grid-cols-2 gap-12 lg:gap-16 xl:gap-24 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <TagPill className="bg-white/10 text-white border border-white/20 mb-6">
            👋 Welcome to my Portfolio
          </TagPill>

          <h1 className="font-sans text-5xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight text-white">
            Hi,<br />
            I'm <span className="text-gradient">Hariharan M</span>
          </h1>

          <div className="h-10 lg:h-12 overflow-hidden mb-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={roleIndex}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="text-xl md:text-2xl font-mono text-muted flex items-center gap-2"
              >
                <span className="text-primary">&gt;</span> {roles[roleIndex]}
              </motion.div>
            </AnimatePresence>
          </div>

          <p className="text-lg md:text-xl text-muted mb-8 max-w-2xl leading-relaxed">
            I combine technical expertise with leadership experience to build scalable software products, manage startup operations, and create secure digital solutions. My journey bridges engineering, entrepreneurship, and innovation.
          </p>

          <div className="flex flex-wrap gap-4 mb-10">
            <GradientButton href="/resume.pdf" download>Download Resume</GradientButton>
            <GradientButton variant="outline" href="#projects">View My Work</GradientButton>
            <GradientButton variant="outline" href="#contact">Hire Me</GradientButton>
          </div>

          <div className="flex items-center gap-4">
            <a href="https://github.com/HARIHARAN-2746" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full bg-white/5 hover:bg-primary/20 border border-white/10 text-muted hover:text-white transition-all hover:scale-110">
              <Github size={20} />
            </a>
            <a href="https://www.linkedin.com/in/hariharan-m-15797032a" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full bg-white/5 hover:bg-[#0077b5]/20 border border-white/10 text-muted hover:text-white transition-all hover:scale-110">
              <Linkedin size={20} />
            </a>
            <a href="https://www.instagram.com/harizz._.offx._?igsh=MWNyaTNjbTh3OWJkbQ==" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full bg-white/5 hover:bg-[#e1306c]/20 border border-white/10 text-muted hover:text-white transition-all hover:scale-110">
              <Instagram size={20} />
            </a>
            <a href="mailto:harimurugan2746@gmail.com" className="p-2.5 rounded-full bg-white/5 hover:bg-accent/20 border border-white/10 text-muted hover:text-white transition-all hover:scale-110">
              <Mail size={20} />
            </a>
          </div>
        </motion.div>

        {/* Right Content - Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex justify-center items-center lg:justify-end"
        >
          <div className="relative w-72 h-96 lg:w-[450px] lg:h-[550px] xl:w-[500px] xl:h-[650px]">
            {/* Glowing Glass Card */}
            <div className="absolute inset-0 bg-white/5 border border-white/10 backdrop-blur-sm rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(59,130,246,0.15)] group">
              <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-transparent to-transparent z-10" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/hari.jpeg"
                alt="Hariharan M"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            {/* Floating Icons */}
            {floatingIcons.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  animate={{
                    y: [0, -15, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: item.delay
                  }}
                  className="absolute p-3 bg-[#050816]/80 backdrop-blur-md border border-white/10 rounded-xl shadow-lg z-20"
                  style={{
                    top: `calc(50% + ${item.y}%)`,
                    left: `calc(50% + ${item.x}%)`,
                  }}
                >
                  <Icon className="text-primary" size={24} />
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
