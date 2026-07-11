import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Code, Sparkles, ChevronRight, GraduationCap } from 'lucide-react';

const experiences = [
  {
    id: 1,
    type: 'Academic Project',
    title: 'THINK-BUS – Intelligent Predictive Campus Bus Rerouting System',
    role: 'Full Stack Developer',
    duration: '2025 – Present',
    icon: <GraduationCap className="w-5 h-5 text-blue-400" />,
    accent: '#3b82f6',
    responsibilities: [
      'Designed and developed major features.',
      'Worked on frontend and backend integration.',
      'Collaborated with teammates throughout development.',
      'Solved technical challenges during implementation.',
      'Learned modern web development practices.'
    ]
  },
  {
    id: 2,
    type: 'Personal Projects',
    title: 'Independent Software Development',
    role: 'Independent Developer',
    duration: 'Ongoing',
    icon: <Code className="w-5 h-5 text-purple-400" />,
    accent: '#a855f7',
    responsibilities: [
      'Built personal web applications.',
      'Explored modern technologies.',
      'Improved programming and problem-solving skills.',
      'Learned through experimentation and practice.'
    ]
  }
];

const ExperienceCard = ({ exp, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="relative pl-8 sm:pl-32 py-6 group"
    >
      {/* Timeline Node */}
      <div className="absolute left-0 sm:left-8 top-8 flex flex-col items-center justify-center">
        <motion.div
          whileHover={{ scale: 1.2, rotate: 360 }}
          transition={{ duration: 0.5 }}
          className="w-12 h-12 rounded-full flex items-center justify-center z-10 border border-white/20 bg-[#0a0a0a]"
          style={{
            boxShadow: `0 0 20px ${exp.accent}40, inset 0 0 15px ${exp.accent}20`
          }}
        >
          {exp.icon}
        </motion.div>
      </div>

      {/* Date display for Desktop */}
      <div className="hidden sm:block absolute left-8 top-9 -translate-x-full pr-8 text-right w-32">
        <span className="text-sm font-semibold tracking-wider uppercase text-white/60">
          {exp.duration}
        </span>
      </div>

      {/* Card Content */}
      <motion.div
        whileHover={{ y: -5 }}
        className="relative rounded-3xl p-6 sm:p-8 ml-6 sm:ml-0 overflow-hidden"
        style={{
          background: 'linear-gradient(145deg, rgba(18,18,30,0.6) 0%, rgba(10,10,20,0.8) 100%)',
          border: '1px solid rgba(255,255,255,0.08)',
          boxShadow: '0 16px 40px rgba(0,0,0,0.4)',
          backdropFilter: 'blur(16px)'
        }}
      >
        {/* Animated Glow on Hover */}
        <div 
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: `radial-gradient(800px circle at 50% 0%, ${exp.accent}15, transparent)`
          }}
        />

        <div className="relative z-10">
          {/* Mobile Date */}
          <div className="sm:hidden mb-3">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-white/5 border border-white/10 text-white/70">
              {exp.duration}
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
            <div>
              <span 
                className="text-xs font-bold uppercase tracking-widest mb-2 block"
                style={{ color: exp.accent }}
              >
                {exp.type}
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2 leading-tight group-hover:text-glow transition-all">
                {exp.title}
              </h3>
              <p className="text-lg text-white/70 font-medium flex items-center gap-2">
                <Briefcase className="w-4 h-4" />
                {exp.role}
              </p>
            </div>
          </div>

          <div className="h-px w-full bg-gradient-to-r from-white/10 to-transparent mb-6" />

          <ul className="space-y-3">
            {exp.responsibilities.map((req, i) => (
              <li key={i} className="flex items-start gap-3 text-white/75 text-sm sm:text-base leading-relaxed">
                <ChevronRight 
                  className="w-5 h-5 flex-shrink-0 mt-0.5" 
                  style={{ color: exp.accent }}
                />
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Experience = () => {
  return (
    <section id="experience" className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Ambient Lights */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[120px] translate-y-1/3 -translate-x-1/4" />
      </div>

      <div className="relative z-10 container mx-auto max-w-5xl">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/30 mb-5"
            style={{ background: 'rgba(168,85,247,0.08)', backdropFilter: 'blur(12px)' }}
          >
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-sm font-medium text-white/80">Experience</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6"
            style={{ textShadow: '0 0 40px rgba(255,255,255,0.15)' }}
          >
            Learning Through <br className="hidden sm:block" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
              Building & Collaboration
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-3xl mx-auto text-white/60 text-lg leading-relaxed"
          >
            As a computer science undergraduate, my journey has been driven by a passion for creating and learning. While I am still a student, I've gained valuable, hands-on experience by actively building both academic and personal software projects. Every project has challenged me to improve my technical abilities, refine my problem-solving skills, and understand the importance of effective communication and teamwork. I genuinely enjoy collaborating with others, exchanging ideas, and taking ownership of development tasks. I believe that practical expertise comes from consistently building and iterating, and I am excited to apply these experiences in a professional software engineering environment.
          </motion.p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: '100%' }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute left-6 sm:left-[56px] top-8 bottom-8 w-px"
            style={{
              background: 'linear-gradient(to bottom, transparent, rgba(59,130,246,0.5), rgba(168,85,247,0.5), transparent)'
            }}
          />

          {/* Experience Entries */}
          <div className="space-y-8 sm:space-y-12">
            {experiences.map((exp, index) => (
              <ExperienceCard key={exp.id} exp={exp} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
