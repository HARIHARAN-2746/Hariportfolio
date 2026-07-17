import Link from "next/link";
import { Mail } from "lucide-react";
import { Github, Linkedin, Instagram } from "@/components/ui/Icons";

export function Footer() {
  return (
    <footer className="bg-[#050816] py-16 border-t border-white/10 relative z-10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
          <div className="text-center md:text-left">
            <h2 className="font-sans font-bold text-2xl mb-2 text-white">Hariharan M</h2>
            <p className="text-primary font-medium mb-1">Chief Operating Officer • Full Stack Developer • Cyber Security Student</p>
            <p className="text-muted">DenveX</p>
          </div>

          <div className="flex items-center gap-4">
            <a href="https://www.linkedin.com/in/hariharan-m-15797032a" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-white/5 hover:bg-primary/20 hover:text-primary transition-all text-white border border-white/10">
              <Linkedin size={20} />
            </a>
            <a href="https://github.com/HARIHARAN-2746" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-white/5 hover:bg-primary/20 hover:text-primary transition-all text-white border border-white/10">
              <Github size={20} />
            </a>
            <a href="mailto:harimurugan2746@gmail.com" className="p-3 rounded-full bg-white/5 hover:bg-primary/20 hover:text-primary transition-all text-white border border-white/10">
              <Mail size={20} />
            </a>
            <a href="https://www.instagram.com/harizz._.offx._?igsh=MWNyaTNjbTh3OWJkbQ==" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-white/5 hover:bg-primary/20 hover:text-primary transition-all text-white border border-white/10">
              <Instagram size={20} />
            </a>
          </div>
        </div>

        <div className="text-center pt-8 border-t border-white/10 text-sm text-muted">
          <p>
            © {new Date().getFullYear()} Hariharan M. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
