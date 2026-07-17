"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface BracketPhotoProps {
  src: string;
  alt: string;
  className?: string;
}

export function BracketPhoto({ src, alt, className }: BracketPhotoProps) {
  return (
    <div className={cn("relative inline-block", className)}>
      {/* Floating gradient blob behind photo */}
      <div className="absolute -inset-4 bg-gradient-to-r from-blue/20 to-purple/20 blur-2xl rounded-full opacity-50 animate-pulse-slow" />
      
      {/* Container with brackets */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10"
      >
        {/* Top Left Bracket */}
        <div className="absolute -top-4 -left-4 w-8 h-8 border-t-2 border-l-2 border-crimson" />
        {/* Top Right Bracket */}
        <div className="absolute -top-4 -right-4 w-8 h-8 border-t-2 border-r-2 border-crimson" />
        {/* Bottom Left Bracket */}
        <div className="absolute -bottom-4 -left-4 w-8 h-8 border-b-2 border-l-2 border-crimson" />
        {/* Bottom Right Bracket */}
        <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b-2 border-r-2 border-crimson" />
        
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          className="relative z-10 rounded shadow-2xl object-cover"
        />
      </motion.div>
    </div>
  );
}
