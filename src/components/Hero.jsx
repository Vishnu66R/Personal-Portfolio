import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowRight, Download, Send } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const roles = [
  "Software Developer",
  "Full Stack Developer",
  "Java Programmer",
  "Python Developer",
  "Problem Solver"
];

const Hero = () => {
  const [currentRole, setCurrentRole] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="min-h-screen relative flex items-center pt-20 pb-10 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">
          
          {/* LEFT SIDE: Image Container */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full lg:w-5/12 flex justify-center lg:justify-start order-1 lg:order-1 relative"
          >
            {/* Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-secondary/30 rounded-full blur-[80px] -z-10 animate-spin-slow"></div>
            
            {/* Glass Card Behind Image */}
            <motion.div 
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="relative p-2 lg:p-4 rounded-[2rem] lg:rounded-[3rem] glass-card group"
            >
              {/* Animated Gradient Ring */}
              <div className="absolute inset-0 rounded-[2rem] lg:rounded-[3rem] bg-gradient-to-tr from-primary via-secondary to-accent opacity-50 blur-[2px] group-hover:opacity-80 transition-opacity duration-500"></div>
              <div className="absolute inset-[2px] rounded-[2rem] lg:rounded-[3rem] bg-background"></div>
              
              {/* Image Frame */}
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[400px] lg:h-[400px] rounded-[1.8rem] lg:rounded-[2.8rem] overflow-hidden bg-white/5 border border-white/10">
                <motion.img 
                  initial={{ scale: 1.1 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  src="/my_photo.jpg" 
                  alt="Profile" 
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Overlay subtle gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent opacity-60"></div>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT SIDE: Content */}
          <div className="w-full lg:w-7/12 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-2">
            
            {/* Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/30 mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
              </span>
              <span className="text-xs sm:text-sm font-medium text-primary-50">Available for Software Engineering Opportunities</span>
            </motion.div>

            {/* Headings */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight mb-2 text-glow"
            >
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">VISHNU R</span>
            </motion.h1>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-xl sm:text-2xl lg:text-3xl font-medium text-white/80 mb-2"
            >
              Computer Science Undergraduate
            </motion.h2>

            {/* Typing Effect */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="h-8 sm:h-10 mb-6 flex items-center"
            >
              <div className="text-lg sm:text-xl font-medium text-accent">
                {roles[currentRole]}
                <motion.span 
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="ml-1 inline-block w-0.5 h-5 bg-accent align-middle"
                ></motion.span>
              </div>
            </motion.div>

            {/* Description */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="text-base sm:text-lg text-white/60 max-w-2xl leading-relaxed mb-10"
            >
              A passionate Computer Science Undergraduate with interests in software development, 
              full-stack engineering, artificial intelligence, scalable applications and solving 
              real-world challenges through technology.
            </motion.p>

            {/* Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-10"
            >
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-6 py-3 rounded-full bg-white text-background font-semibold shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] transition-all"
              >
                View Projects <ArrowRight className="w-4 h-4" />
              </motion.button>
              
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-6 py-3 rounded-full glass hover:bg-white/10 border border-white/20 text-white font-medium transition-all"
              >
                <Download className="w-4 h-4" /> Download Resume
              </motion.button>

              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-6 py-3 rounded-full glass hover:bg-white/10 border border-white/20 text-white font-medium transition-all sm:hidden lg:flex"
              >
                <Send className="w-4 h-4" /> Contact Me
              </motion.button>
            </motion.div>

            {/* Social Icons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="flex items-center gap-5"
            >
              {[
                { icon: <FaGithub className="w-5 h-5" />, href: "#" },
                { icon: <FaLinkedin className="w-5 h-5" />, href: "#" },
                { icon: <Mail className="w-5 h-5" />, href: "#" }
              ].map((social, idx) => (
                <motion.a
                  key={idx}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  href={social.href}
                  className="w-10 h-10 rounded-full glass flex items-center justify-center text-white/70 hover:text-white hover:border-primary/50 transition-colors shadow-lg"
                >
                  {social.icon}
                </motion.a>
              ))}
            </motion.div>
            
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
