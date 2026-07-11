import React from 'react';
import { motion } from 'framer-motion';
import { Mail, ChevronRight } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const links = [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ];

  const socials = [
    { icon: <FaGithub className="w-5 h-5" />, href: '#', label: 'GitHub' },
    { icon: <FaLinkedin className="w-5 h-5" />, href: '#', label: 'LinkedIn' },
    { icon: <Mail className="w-5 h-5" />, href: 'mailto:#', label: 'Email' },
  ];

  return (
    <footer className="relative pt-20 pb-10 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Animated Divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-white/10">
        <motion.div
          animate={{ x: ['-100%', '200%'] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          className="absolute top-0 left-0 w-1/3 h-full"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(59,130,246,0.5), transparent)'
          }}
        />
      </div>

      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand/Logo Area */}
          <div className="col-span-1 md:col-span-1 flex flex-col items-center md:items-start text-center md:text-left">
            <span className="text-2xl font-bold tracking-tight text-white mb-4">
              [Your Name]<span className="text-primary">.</span>
            </span>
            <p className="text-sm text-white/50 leading-relaxed max-w-xs">
              Building modern, beautiful, and scalable digital experiences. Let's create something amazing together.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-span-1 flex flex-col items-center md:items-start">
            <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-3 text-center md:text-left">
              {links.map((link) => (
                <li key={link.label}>
                  <a 
                    href={link.href} 
                    className="text-white/60 hover:text-primary transition-colors text-sm flex items-center justify-center md:justify-start gap-1 group"
                  >
                    <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials & Connect */}
          <div className="col-span-1 flex flex-col items-center md:items-start">
            <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Connect</h4>
            <div className="flex gap-4">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-primary hover:bg-primary/10 transition-all hover:-translate-y-1"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs text-center md:text-left">
            © {currentYear} [Your Name]. All rights reserved.
          </p>
          <p className="text-white/40 text-xs flex items-center gap-1">
            Designed & Developed by <span className="text-white/80 font-medium ml-1">[Your Name]</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
