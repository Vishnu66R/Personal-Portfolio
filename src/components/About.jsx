import React, { useEffect, useState } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import { Code2, BrainCircuit, Bot, Layers, Palette, GraduationCap, Server, Sparkles } from 'lucide-react';

// Animated Counter Component
const AnimatedCounter = ({ from, to, duration = 2 }) => {
  const [count, setCount] = useState(from);
  const nodeRef = React.useRef(null);
  const inView = useInView(nodeRef, { once: true, margin: "-100px" });

  useEffect(() => {
    if (inView) {
      let startTime;
      let animationFrame;

      const updateCount = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const progress = (timestamp - startTime) / (duration * 1000);
        
        if (progress < 1) {
          setCount(Math.floor(from + (to - from) * progress));
          animationFrame = requestAnimationFrame(updateCount);
        } else {
          setCount(to);
        }
      };

      animationFrame = requestAnimationFrame(updateCount);
      return () => cancelAnimationFrame(animationFrame);
    }
  }, [inView, from, to, duration]);

  return <span ref={nodeRef}>{count}</span>;
};

const About = () => {
  const stats = [
    { label: "Years of Learning", value: 3, suffix: "+" },
    { label: "Projects Completed", value: 15, suffix: "+" },
    { label: "Certifications", value: 3, suffix: "" },
  ];

  const interests = [
    { title: "Software Development", icon: <Code2 className="w-6 h-6" /> },
    { title: "Problem Solving", icon: <BrainCircuit className="w-6 h-6" /> },
    { title: "Machine Learning", icon: <Bot className="w-6 h-6" /> },
    { title: "Full Stack Development", icon: <Server className="w-6 h-6" /> },
    { title: "UI/UX", icon: <Palette className="w-6 h-6" /> },
    { title: "Continuous Learning", icon: <GraduationCap className="w-6 h-6" /> },
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="container mx-auto max-w-7xl">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-secondary/30 mb-4"
          >
            <Sparkles className="w-4 h-4 text-secondary" />
            <span className="text-sm font-medium text-secondary-50">Get to Know Me</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-glow"
          >
            About Me
          </motion.h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
          
          {/* LEFT SIDE: Abstract Visual */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="w-full lg:w-5/12 order-2 lg:order-1"
          >
            <div className="relative w-full aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-secondary/20 to-accent/20 rounded-[2.5rem] blur-[60px] animate-spin-slow"></div>
              
              <div className="relative h-full w-full glass-card rounded-[2.5rem] p-8 flex flex-col justify-between overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[50px] -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/30 transition-colors duration-700"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/20 rounded-full blur-[50px] translate-y-1/2 -translate-x-1/2 group-hover:bg-secondary/30 transition-colors duration-700"></div>
                
                <div className="relative z-10 flex flex-col items-center justify-center h-full gap-8">
                  <motion.div 
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="p-6 glass rounded-2xl border border-white/20 shadow-[0_0_30px_rgba(59,130,246,0.2)]"
                  >
                    <Code2 className="w-16 h-16 text-primary" />
                  </motion.div>
                  
                  <div className="flex gap-6">
                    <motion.div 
                      animate={{ y: [0, 10, 0] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                      className="p-4 glass rounded-xl border border-white/20 shadow-[0_0_20px_rgba(168,85,247,0.2)]"
                    >
                      <Layers className="w-8 h-8 text-secondary" />
                    </motion.div>
                    
                    <motion.div 
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                      className="p-4 glass rounded-xl border border-white/20 shadow-[0_0_20px_rgba(6,182,212,0.2)]"
                    >
                      <BrainCircuit className="w-8 h-8 text-accent" />
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT SIDE: Content */}
          <div className="w-full lg:w-7/12 order-1 lg:order-2 flex flex-col gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-white/70 text-lg leading-relaxed space-y-4"
            >
              <p>
                Hello! I am a Computer Science Undergraduate who enjoys solving real-world 
                problems through technology. I love learning new tools and continuously 
                improving my programming skills by working on projects that allow me to apply 
                what I learn in practical ways.
              </p>
              <p>
                I really enjoy collaborating with others, sharing ideas, and helping out 
                teammates whenever possible because I believe teamwork brings out the best 
                results. My approach focuses on writing clean, practical code and taking away a 
                new lesson from every project I build. Right now, I am actively preparing for 
                Software Engineering opportunities and looking forward to contributing to 
                meaningful projects.
              </p>
            </motion.div>

            {/* Statistics */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-4">
              {stats.map((stat, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="glass p-4 rounded-2xl flex flex-col items-center justify-center text-center border-white/5 hover:border-primary/30 transition-all group"
                >
                  <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-white to-white/50 group-hover:from-primary group-hover:to-secondary transition-all">
                    <AnimatedCounter from={0} to={stat.value} />{stat.suffix}
                  </span>
                  <span className="text-xs sm:text-sm text-white/50 mt-1 font-medium">{stat.label}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* What I Enjoy Section */}
        <div className="mt-24">
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-2xl font-bold mb-8 text-center"
          >
            What I Enjoy
          </motion.h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {interests.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="glass-card p-6 rounded-2xl border-white/10 hover:border-accent/30 transition-all flex items-center gap-4 group cursor-default"
              >
                <div className="p-3 rounded-xl bg-white/5 text-white/70 group-hover:text-accent group-hover:bg-accent/10 transition-colors">
                  {item.icon}
                </div>
                <h4 className="font-medium text-white/90 group-hover:text-white transition-colors">
                  {item.title}
                </h4>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
