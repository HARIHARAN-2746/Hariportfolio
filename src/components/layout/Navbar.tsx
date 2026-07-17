"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { GradientButton } from "@/components/ui/GradientButton";

const navLinks = [
  { name: "Home", path: "#home" },
  { name: "About", path: "#about" },
  { name: "Experience", path: "#experience" },
  { name: "Skills", path: "#skills" },
  { name: "Projects", path: "#projects" },
  { name: "Education", path: "#education" },
  { name: "Achievements", path: "#achievements" },
  { name: "Contact", path: "#contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Scroll spy logic
      const sections = navLinks.map(link => link.path.substring(1));
      let current = "home";

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            current = section;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    setIsOpen(false);
    
    const targetId = path.substring(1);
    const element = document.getElementById(targetId);
    
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80, // Offset for navbar
        behavior: "smooth"
      });
      // Fallback for immediate state update (scrollspy might delay)
      setActiveSection(targetId);
    }
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
          scrolled ? "bg-[#050816]/80 backdrop-blur-md border-b border-white/5 py-4 shadow-lg shadow-black/20" : "bg-transparent py-6"
        )}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <a href="#home" onClick={(e) => handleClick(e, "#home")} className="group relative z-50">
            <span className="font-sans font-bold text-2xl tracking-tighter text-white">
              Hariharan M<span className="text-primary">.</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => handleClick(e, link.path)}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary",
                  activeSection === link.path.substring(1) ? "text-white" : "text-muted"
                )}
              >
                {link.name}
              </a>
            ))}
            <div className="flex gap-3 ml-4">
              <GradientButton variant="outline" href="/resume.pdf" className="py-2 px-4 text-sm" download>
                Resume
              </GradientButton>
              <GradientButton href="#contact" onClick={(e) => handleClick(e as any, "#contact")} className="py-2 px-4 text-sm">
                Hire Me
              </GradientButton>
            </div>
          </nav>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden text-white relative z-50"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-30 bg-[#050816]/95 backdrop-blur-xl pt-24 px-6 lg:hidden overflow-y-auto"
          >
            <div className="flex flex-col gap-6 items-center pb-12">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <a
                    href={link.path}
                    onClick={(e) => handleClick(e, link.path)}
                    className={cn(
                      "text-2xl font-sans font-medium",
                      activeSection === link.path.substring(1) ? "text-primary" : "text-white"
                    )}
                  >
                    {link.name}
                  </a>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.05 }}
                className="mt-4 flex flex-col gap-4 w-full max-w-xs"
              >
                <GradientButton variant="outline" href="/resume.pdf" download className="w-full">
                  Download Resume
                </GradientButton>
                <GradientButton href="#contact" onClick={(e) => handleClick(e as any, "#contact")} className="w-full">
                  Hire Me
                </GradientButton>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
