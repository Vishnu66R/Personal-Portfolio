import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sun, Menu, X, Download } from 'lucide-react';

const navLinks = [
  "Home", "About", "Education", "Skills", "Projects", 
  "Experience", "Certifications", "Achievements", 
  "Coding Profiles", "Contact"
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between transition-all duration-300 ${
          scrolled ? 'glass px-6 py-3 rounded-2xl shadow-lg' : 'px-2'
        }`}>
          {/* Logo / Brand */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 cursor-pointer"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white font-bold text-lg shadow-[0_0_15px_rgba(59,130,246,0.5)]">
              P
            </div>
            <span className="font-semibold text-lg tracking-tight hidden sm:block text-glow">Portfolio</span>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-6 text-sm font-medium text-white/70">
            {navLinks.map((link) => (
              <a 
                key={link} 
                href={`#${link.toLowerCase().replace(' ', '-')}`}
                className="hover:text-white transition-colors duration-200 relative group"
              >
                {link}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full rounded-full"></span>
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button className="p-2 rounded-full hover:bg-white/10 transition-colors hidden sm:flex">
              <Sun className="w-5 h-5 text-white/80" />
            </button>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="/resume.pdf"
              className="hidden sm:flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 px-4 py-2 rounded-full text-sm font-medium transition-all backdrop-blur-md"
            >
              <Download className="w-4 h-4" />
              Resume
            </motion.a>
            
            {/* Mobile Menu Toggle */}
            <button 
              className="xl:hidden p-2 rounded-lg bg-white/5 border border-white/10"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 p-4 xl:hidden"
          >
            <div className="glass-card rounded-2xl p-6 flex flex-col gap-4">
              <nav className="flex flex-col gap-4 text-sm font-medium text-white/80">
                {navLinks.map((link) => (
                  <a 
                    key={link} 
                    href={`#${link.toLowerCase().replace(' ', '-')}`}
                    className="hover:text-white hover:translate-x-2 transition-transform duration-200"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link}
                  </a>
                ))}
              </nav>
              <div className="h-px w-full bg-white/10 my-2"></div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Theme</span>
                <button className="p-2 rounded-full bg-white/5">
                  <Sun className="w-4 h-4 text-white/80" />
                </button>
              </div>
              <button className="w-full flex items-center justify-center gap-2 bg-primary/20 hover:bg-primary/30 border border-primary/30 text-primary px-4 py-3 rounded-xl text-sm font-medium transition-all">
                <Download className="w-4 h-4" />
                Download Resume
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
