"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { TagPill } from "@/components/ui/TagPill";
import { GlassCard } from "@/components/ui/GlassCard";
import { GradientButton } from "@/components/ui/GradientButton";
import { Mail, Phone, MapPin, GitBranch, Users, Send } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <main className="container mx-auto px-6 max-w-6xl">
      <div className="flex flex-col items-center mb-16">
        <TagPill>Contact Me</TagPill>
        <h1 className="font-display text-4xl lg:text-5xl font-bold text-center">
          Let's Work <span className="text-crimson">Together</span>
        </h1>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 items-start">
        {/* LEFT - Contact Details */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-8"
        >
          <GlassCard className="p-8">
            <h2 className="font-display text-2xl font-bold text-white mb-6">Get in Touch</h2>
            <div className="flex flex-col gap-6">
              <a href="mailto:hello@hariharan.com" className="flex items-center gap-4 group">
                <div className="p-3 bg-white/5 border border-white/10 rounded-xl group-hover:bg-crimson group-hover:border-crimson transition-all">
                  <Mail size={24} className="text-white" />
                </div>
                <div>
                  <p className="text-sm text-muted">Email</p>
                  <p className="font-medium text-white group-hover:text-crimson transition-colors">hello@hariharan.com</p>
                </div>
              </a>
              <a href="tel:+919876543210" className="flex items-center gap-4 group">
                <div className="p-3 bg-white/5 border border-white/10 rounded-xl group-hover:bg-crimson group-hover:border-crimson transition-all">
                  <Phone size={24} className="text-white" />
                </div>
                <div>
                  <p className="text-sm text-muted">Phone</p>
                  <p className="font-medium text-white group-hover:text-crimson transition-colors">+91 98765 43210</p>
                </div>
              </a>
              <div className="flex items-center gap-4 group">
                <div className="p-3 bg-white/5 border border-white/10 rounded-xl">
                  <MapPin size={24} className="text-white" />
                </div>
                <div>
                  <p className="text-sm text-muted">Location</p>
                  <p className="font-medium text-white">Chennai, India</p>
                </div>
              </div>
            </div>

            <hr className="border-white/10 my-8" />

            <h3 className="font-bold text-white mb-4">Social Profiles</h3>
            <div className="flex gap-4">
              <a href="#" className="p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-[#0077b5] transition-all">
                <Users size={24} className="text-white" />
              </a>
              <a href="#" className="p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-[#333] transition-all">
                <GitBranch size={24} className="text-white" />
              </a>
            </div>
          </GlassCard>
        </motion.div>

        {/* RIGHT - Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <GlassCard className="p-8">
            <h2 className="font-display text-2xl font-bold text-white mb-6">Send a Message</h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-muted mb-2">Your Name</label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-crimson transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-muted mb-2">Email Address</label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-crimson transition-colors"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-muted mb-2">Message</label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-crimson transition-colors resize-none"
                  placeholder="How can I help you?"
                />
              </div>

              <div className="mt-2">
                <GradientButton
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full flex items-center justify-center gap-2"
                >
                  {status === "loading" ? "Sending..." : (
                    <>
                      <span>Send Message</span>
                      <Send size={18} />
                    </>
                  )}
                </GradientButton>
              </div>

              {status === "success" && (
                <p className="text-green-500 text-sm text-center mt-2">Message sent successfully!</p>
              )}
              {status === "error" && (
                <p className="text-red-500 text-sm text-center mt-2">Failed to send message. Please try again.</p>
              )}
            </form>
          </GlassCard>
        </motion.div>
      </div>
    </main>
  );
}
