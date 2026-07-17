"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import React from "react";

type GradientButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "outline";
  href?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement> & React.AnchorHTMLAttributes<HTMLAnchorElement>;

export function GradientButton({ children, className, variant = "primary", href, ...props }: GradientButtonProps) {
  const isOutline = variant === "outline";
  const anchorProps = href ? (props as React.AnchorHTMLAttributes<HTMLAnchorElement>) : {} as React.AnchorHTMLAttributes<HTMLAnchorElement>;
  const buttonProps = href ? {} : (props as any);

  const content = (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        "relative flex items-center justify-center px-6 py-3 font-semibold rounded-full overflow-hidden group transition-all",
        isOutline ? "bg-transparent border border-white/20 text-white hover:border-white/40" : "bg-gradient-to-r from-blue to-purple text-white shadow-lg",
        className
      )}
      {...buttonProps}
    >
      {!isOutline && (
        <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
      )}
      <span className="relative z-10">{children}</span>
    </motion.button>
  );

  if (href) {
    return (
      <a href={href} className="inline-block" {...anchorProps}>
        {content}
      </a>
    );
  }

  return content;
}
