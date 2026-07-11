import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink, ShieldCheck, Sparkles, BookOpen, Calendar, Key } from 'lucide-react';

const certifications = [
  {
    id: 1,
    title: 'AWS Certified Cloud Practitioner',
    organization: 'Amazon Web Services',
    date: 'August 2025',
    credentialId: 'AWS-12345-PLACEHOLDER',
    verifyLink: '#',
    accent: '#ff9900', // AWS Orange
    icon: <Award className="w-8 h-8 text-white" />
  },
  {
    id: 2,
    title: 'Meta Front-End Developer',
    organization: 'Coursera (Meta)',
    date: 'June 2025',
    credentialId: 'META-67890-PLACEHOLDER',
    verifyLink: '#',
    accent: '#0668E1', // Meta Blue
    icon: <BookOpen className="w-8 h-8 text-white" />
  },
  {
    id: 3,
    title: 'Google Data Analytics Professional',
    organization: 'Coursera (Google)',
    date: 'Expected Dec 2025',
    credentialId: 'IN PROGRESS',
    verifyLink: '#',
    accent: '#34A853', // Google Green
    icon: <ShieldCheck className="w-8 h-8 text-white" />
  }
];

const CertCard = ({ cert, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      whileHover={{ y: -6, scale: 1.02 }}
      className="relative rounded-3xl p-6 group h-full flex flex-col"
      style={{
        background: 'linear-gradient(145deg, rgba(20,20,30,0.6) 0%, rgba(10,10,20,0.9) 100%)',
        border: '1px solid rgba(255,255,255,0.07)',
        boxShadow: '0 16px 40px rgba(0,0,0,0.4)',
        backdropFilter: 'blur(16px)'
      }}
    >
      {/* Hover glow background */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none"
        style={{
          background: `radial-gradient(600px circle at 50% 0%, ${cert.accent}15, transparent)`
        }}
      />
      
      {/* Animated top border line */}
      <div 
        className="absolute top-0 left-0 right-0 h-[2px] rounded-t-3xl opacity-50 group-hover:opacity-100 transition-opacity"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${cert.accent} 50%, transparent 100%)`
        }}
      />

      <div className="relative z-10 flex-1 flex flex-col">
        {/* Header: Logo and Badge */}
        <div className="flex justify-between items-start mb-6">
          <motion.div 
            whileHover={{ rotate: [0, -10, 10, -10, 0] }}
            transition={{ duration: 0.5 }}
            className="w-14 h-14 rounded-2xl flex items-center justify-center border border-white/10"
            style={{ 
              background: `linear-gradient(135deg, ${cert.accent}90, ${cert.accent}40)`,
              boxShadow: `0 8px 24px ${cert.accent}40`
            }}
          >
            {cert.icon}
          </motion.div>

          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/5 border border-white/10 text-white/70">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            Verified
          </div>
        </div>

        {/* Title and Org */}
        <div className="mb-6 flex-1">
          <h3 className="text-xl font-bold text-white mb-2 leading-snug group-hover:text-glow transition-all">
            {cert.title}
          </h3>
          <p className="text-sm font-medium" style={{ color: `${cert.accent}cc` }}>
            {cert.organization}
          </p>
        </div>

        {/* Details: Date & Credential ID */}
        <div className="space-y-2 mb-6 pt-4 border-t border-white/5">
          <div className="flex items-center gap-2 text-xs text-white/50">
            <Calendar className="w-3.5 h-3.5 flex-shrink-0" />
            <span>Issued: {cert.date}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-white/50">
            <Key className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="truncate">ID: {cert.credentialId}</span>
          </div>
        </div>

        {/* Verify Button */}
        <motion.a
          href={cert.verifyLink}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="flex items-center justify-center gap-2 w-full py-2.5 rounded-full text-sm font-semibold transition-all border border-white/10 bg-white/5 hover:bg-white/10 text-white group-hover:border-white/20"
          style={{
            boxShadow: `0 4px 15px rgba(0,0,0,0.2)`
          }}
        >
          Verify Certificate
          <ExternalLink className="w-4 h-4" />
        </motion.a>
      </div>
    </motion.div>
  );
};

const Certifications = () => {
  return (
    <section id="certifications" className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Ambient Lights */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[100px] -translate-x-1/2" />
        <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] translate-x-1/3" />
      </div>

      <div className="relative z-10 container mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/30 mb-5"
            style={{ background: 'rgba(6,182,212,0.08)', backdropFilter: 'blur(12px)' }}
          >
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="text-sm font-medium text-white/80">Continuous Learning</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6"
            style={{ textShadow: '0 0 40px rgba(255,255,255,0.15)' }}
          >
            Certifications
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-3xl mx-auto text-white/60 text-lg leading-relaxed"
          >
            Learning doesn't stop when I leave the classroom. I've always enjoyed exploring new technologies and concepts on my own time. Online courses and certifications have been a great way for me to structure that learning and strengthen my technical foundations. I believe that being a good software developer means constantly adapting and picking up new skills as the industry evolves. I'm excited to keep building this habit of continuous learning and look forward to earning more certifications as I progress in my career.
          </motion.p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {certifications.map((cert, index) => (
            <CertCard key={cert.id} cert={cert} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
