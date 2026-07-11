import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles, ExternalLink, X,
  CheckCircle2, Clock, ArrowRight, ChevronLeft, ChevronRight,
  Zap, Code2, Trophy, Layers, BookOpen, Lightbulb, Globe
} from 'lucide-react';
import { FaReact, FaNodeJs, FaGithub, FaJava } from 'react-icons/fa';
import {
  SiTailwindcss, SiFastapi, SiPostgresql, SiSupabase,
  SiLeaflet, SiPython, SiFramer, SiVite, SiJavascript
} from 'react-icons/si';

// ─── Tech Icon Map ─────────────────────────────────────────────────────────────
const TECH = {
  React:           { icon: <FaReact />,       color: '#61dafb' },
  FastAPI:         { icon: <SiFastapi />,      color: '#009688' },
  PostgreSQL:      { icon: <SiPostgresql />,   color: '#4169e1' },
  Supabase:        { icon: <SiSupabase />,     color: '#3ecf8e' },
  Leaflet:         { icon: <SiLeaflet />,      color: '#199900' },
  Python:          { icon: <SiPython />,       color: '#3776ab' },
  'Tailwind CSS':  { icon: <SiTailwindcss />,  color: '#06b6d4' },
  'Framer Motion': { icon: <SiFramer />,       color: '#bb4b96' },
  JavaScript:      { icon: <SiJavascript />,   color: '#f7df1e' },
  'Node.js':       { icon: <FaNodeJs />,       color: '#339933' },
  Vite:            { icon: <SiVite />,         color: '#646cff' },
  Java:            { icon: <FaJava />,         color: '#f89820' },
};

// ─── Project Data ──────────────────────────────────────────────────────────────
const PROJECTS = [
  {
    id: 1,
    flagship: true,
    title: 'THINK-BUS',
    subtitle: 'Intelligent Predictive Campus Bus Rerouting System',
    status: 'Ongoing',
    category: 'AI · Full Stack',
    shortDesc:
      'A smart campus bus management system that uses real-time data and predictive algorithms to dynamically reroute buses, reduce wait times and improve the overall commute experience for students.',
    fullDesc:
      'THINK-BUS is a full-stack intelligent transportation solution designed for campus environments. It collects real-time GPS data from buses, analyses passenger demand patterns and uses a predictive rerouting algorithm to suggest optimal bus routes dynamically.',
    problem:
      'Campus bus systems are notoriously unpredictable — students miss buses, drivers take inefficient routes, and administrators have no real-time visibility into fleet operations.',
    solution:
      'THINK-BUS introduces an intelligent layer on top of existing campus transportation: real-time GPS tracking feeds into a predictive demand model that suggests optimal rerouting.',
    features: [
      'Real-time GPS bus tracking on interactive map',
      'Predictive demand analysis using historical data',
      'Dynamic route rerouting suggestions for drivers',
      'Admin dashboard with live analytics',
      'Student-facing live ETA display',
    ],
    chips: ['Real-time GPS', 'Predictive AI', 'Live Map', 'Admin Panel', 'ETA Engine'],
    tech: ['React', 'FastAPI', 'PostgreSQL', 'Supabase', 'Leaflet', 'Python'],
    role: 'Full Stack Developer — Frontend, Backend API & database schema',
    architecture:
      'React SPA ↔ FastAPI REST backend over HTTPS. PostgreSQL on Supabase handles persistent storage. Leaflet renders live bus positions via WebSocket. Python scripts handle predictive demand modelling.',
    challenges: [
      'Real-time map updates without degrading performance',
      'Designing a predictive algorithm with limited historical data',
      'Handling concurrent admin/student views on the same live dataset',
    ],
    learned: [
      'WebSocket-based real-time data flow architecture',
      'Building demand-prediction models with Python',
      'Scalable REST API design with FastAPI + Supabase',
    ],
    github: '#',
    live: null,
    accent: '#3b82f6',
    glow: 'rgba(59,130,246,0.4)',
    gradientFrom: 'rgba(59,130,246,0.22)',
    gradientTo: 'rgba(168,85,247,0.10)',
  },
  {
    id: 2,
    flagship: false,
    title: 'Portfolio Website',
    subtitle: 'Personal Developer Portfolio',
    status: 'Completed',
    category: 'Web',
    shortDesc:
      'A premium, responsive personal portfolio built with React and Framer Motion, showcasing projects, skills and experience through a modern glassmorphism aesthetic.',
    fullDesc:
      'This portfolio was designed and developed from scratch with a focus on premium aesthetics and smooth UX. It features a deep dark theme, glassmorphism effects, animated gradient backgrounds and smooth scroll transitions. Built using Vite + React for fast performance and Framer Motion for all animations.',
    problem:
      'Generic portfolio templates fail to reflect a developer\'s actual personality and technical depth.',
    solution:
      'A fully custom-built portfolio leveraging cutting-edge web animation libraries and a carefully crafted dark glassmorphism design system.',
    features: [
      'Animated hero section with typing effect',
      'Glassmorphism dark theme design system',
      'Smooth scroll-reveal animations throughout',
      'Fully responsive across all device sizes',
      'Interactive 3D Coverflow project showcase',
    ],
    chips: ['Glassmorphism', 'Framer Motion', 'Responsive', '3D Carousel', 'Dark Theme'],
    tech: ['React', 'Tailwind CSS', 'Framer Motion', 'Vite'],
    role: 'Designer & Developer — Solo project, end-to-end',
    architecture:
      'Vite-powered React SPA with component-based architecture. Tailwind CSS v4 for styling tokens. Framer Motion for all animations. Deployed as a static site.',
    challenges: [
      'Achieving a truly premium feel without overwhelming the content',
      'Implementing smooth 3D carousel transitions in pure React',
      'Balancing animation richness with performance on lower-end devices',
    ],
    learned: [
      'Advanced Framer Motion layout animations and shared transitions',
      'Building a cohesive design system with Tailwind CSS v4',
      'Performance optimisation for animation-heavy React apps',
    ],
    github: '#',
    live: '#',
    accent: '#a855f7',
    glow: 'rgba(168,85,247,0.4)',
    gradientFrom: 'rgba(168,85,247,0.22)',
    gradientTo: 'rgba(6,182,212,0.10)',
  },
  {
    id: 3,
    flagship: false,
    title: 'Project Alpha',
    subtitle: 'Coming Soon',
    status: 'Completed',
    category: 'Academic',
    shortDesc:
      'An academic project exploring full-stack development patterns. Details and source code will be published soon as part of an ongoing documentation effort.',
    fullDesc:
      'Full details for this project are being documented. The project covers interesting academic topics in software engineering and demonstrates applied concepts from coursework.',
    problem: 'Applying theoretical concepts from academic coursework to a practical, working software system.',
    solution: 'A hands-on implementation project that bridges academic theory with real-world engineering practices.',
    features: [
      'Applied academic concepts to working software',
      'Documented architecture and design decisions',
      'Clean, maintainable codebase',
    ],
    chips: ['Academic', 'Full Stack', 'Documented', 'Clean Code'],
    tech: ['React', 'Node.js', 'JavaScript'],
    role: 'Lead Developer',
    architecture: 'Details to be published.',
    challenges: ['Translating theoretical models into practical implementations'],
    learned: ['Bridging academic concepts with production engineering practices'],
    github: '#',
    live: null,
    accent: '#06b6d4',
    glow: 'rgba(6,182,212,0.4)',
    gradientFrom: 'rgba(6,182,212,0.22)',
    gradientTo: 'rgba(59,130,246,0.10)',
  },
  {
    id: 4,
    flagship: false,
    title: 'Project Beta',
    subtitle: 'Coming Soon',
    status: 'Completed',
    category: 'Web · Academic',
    shortDesc:
      'Another upcoming project showcasing backend engineering and data modelling. Full write-up and demo will be available soon.',
    fullDesc:
      'Full details will be added soon. The project demonstrates strong backend architecture skills and data modelling with Python and PostgreSQL.',
    problem: 'Building scalable backend services capable of handling complex data operations efficiently.',
    solution: 'A Python-based backend with FastAPI and PostgreSQL, designed for reliability and scalability.',
    features: [
      'Scalable REST API design',
      'Efficient database schema',
      'Strong data modelling practices',
    ],
    chips: ['REST API', 'Data Modelling', 'Python', 'PostgreSQL'],
    tech: ['Python', 'FastAPI', 'PostgreSQL'],
    role: 'Backend Developer',
    architecture: 'Details to be published.',
    challenges: ['Designing efficient query patterns for complex relational data'],
    learned: ['Advanced PostgreSQL query optimisation and API design patterns'],
    github: '#',
    live: null,
    accent: '#f59e0b',
    glow: 'rgba(245,158,11,0.4)',
    gradientFrom: 'rgba(245,158,11,0.18)',
    gradientTo: 'rgba(59,130,246,0.08)',
  },
];

const mod = (n, m) => ((n % m) + m) % m;

// ─── Status Badge ──────────────────────────────────────────────────────────────
const StatusBadge = ({ status }) => (
  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${
    status === 'Ongoing'
      ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30'
      : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
  }`}>
    {status === 'Ongoing'
      ? <Clock className="w-3 h-3" />
      : <CheckCircle2 className="w-3 h-3" />}
    {status}
  </span>
);

// ─── Tech Chip ─────────────────────────────────────────────────────────────────
const TechChip = ({ name }) => {
  const t = TECH[name];
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border border-white/10 bg-white/5 text-white/65 hover:bg-white/10 hover:border-white/20 transition-all">
      {t && <span style={{ color: t.color }} className="text-sm">{t.icon}</span>}
      {name}
    </span>
  );
};

// ─── Feature Chip ──────────────────────────────────────────────────────────────
const FeatureChip = ({ label, accent }) => (
  <span
    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border"
    style={{ background: `${accent}18`, borderColor: `${accent}45`, color: accent }}
  >
    <Zap className="w-3 h-3" />{label}
  </span>
);

// ─── Flagship Pill ─────────────────────────────────────────────────────────────
const FlagshipPill = () => (
  <motion.span
    animate={{
      boxShadow: [
        '0 0 10px rgba(251,191,36,0.3), 0 0 20px rgba(251,191,36,0.15)',
        '0 0 20px rgba(251,191,36,0.7), 0 0 40px rgba(251,191,36,0.3)',
        '0 0 10px rgba(251,191,36,0.3), 0 0 20px rgba(251,191,36,0.15)',
      ],
    }}
    transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border"
    style={{
      background: 'linear-gradient(135deg, rgba(251,191,36,0.15), rgba(245,158,11,0.08))',
      borderColor: 'rgba(251,191,36,0.5)',
      color: '#fbbf24',
    }}
  >
    <Trophy className="w-3.5 h-3.5" />
    🏆 Flagship Project
  </motion.span>
);

// ─── Project Modal ─────────────────────────────────────────────────────────────
const ProjectModal = ({ project: p, onClose }) => {
  useEffect(() => {
    const fn = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', fn);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', fn);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-8"
      style={{ background: 'rgba(3,3,8,0.88)', backdropFilter: 'blur(20px)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.86, opacity: 0, y: 40 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.86, opacity: 0, y: 40 }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl"
        style={{
          background: 'linear-gradient(145deg, rgba(14,14,26,0.98) 0%, rgba(8,8,18,0.99) 100%)',
          border: `1px solid ${p.accent}55`,
          boxShadow: `0 0 0 1px ${p.accent}20, 0 0 60px ${p.glow}, 0 40px 100px rgba(0,0,0,0.8)`,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top colour bar */}
        <div
          className="absolute top-0 left-0 right-0 h-[3px] rounded-t-3xl"
          style={{ background: `linear-gradient(90deg, ${p.accent}, rgba(168,85,247,0.8), ${p.accent})` }}
        />

        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-10 p-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/15 text-white/50 hover:text-white transition-all"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="p-8 sm:p-10 pt-10">
          {/* Header */}
          <div className="flex flex-wrap gap-2 mb-5">
            {p.flagship && <FlagshipPill />}
            <StatusBadge status={p.status} />
          </div>
          <h3 className="text-3xl font-bold text-white mb-1" style={{ textShadow: `0 0 30px ${p.accent}50` }}>
            {p.title}
          </h3>
          <p className="text-base font-medium mb-7" style={{ color: `${p.accent}cc` }}>{p.subtitle}</p>

          <div className="h-px mb-7" style={{ background: `linear-gradient(90deg, ${p.accent}60, transparent)` }} />

          {/* Sections */}
          {[
            { icon: <BookOpen className="w-3.5 h-3.5" />, label: 'Project Overview', text: p.fullDesc },
            { icon: <Lightbulb className="w-3.5 h-3.5" />, label: 'Problem Statement', text: p.problem },
            { icon: <CheckCircle2 className="w-3.5 h-3.5" />, label: 'Solution', text: p.solution },
            { icon: <Layers className="w-3.5 h-3.5" />, label: 'Architecture', text: p.architecture },
          ].map(({ icon, label, text }) => (
            <div key={label} className="mb-6">
              <h4 className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest mb-2" style={{ color: p.accent }}>
                {icon}{label}
              </h4>
              <p className="text-white/65 text-sm leading-relaxed">{text}</p>
            </div>
          ))}

          {/* Key Features */}
          <div className="mb-6">
            <h4 className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest mb-3" style={{ color: p.accent }}>
              <Zap className="w-3.5 h-3.5" />Key Features
            </h4>
            <ul className="space-y-2">
              {p.features.map((f, i) => (
                <motion.li key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                  className="flex items-start gap-2.5 text-sm text-white/70">
                  <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: p.accent }} />
                  {f}
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div className="mb-6">
            <h4 className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest mb-3" style={{ color: p.accent }}>
              <Code2 className="w-3.5 h-3.5" />Technology Stack
            </h4>
            <div className="flex flex-wrap gap-2">{p.tech.map((t) => <TechChip key={t} name={t} />)}</div>
          </div>

          {/* Challenges */}
          <div className="mb-6">
            <h4 className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest mb-3" style={{ color: p.accent }}>
              <Layers className="w-3.5 h-3.5" />Challenges Faced
            </h4>
            <ul className="space-y-1.5">
              {p.challenges.map((c, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-white/60">
                  <span style={{ color: `${p.accent}80` }} className="mt-0.5">▸</span>{c}
                </li>
              ))}
            </ul>
          </div>

          {/* Learned */}
          <div className="mb-6">
            <h4 className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest mb-3" style={{ color: p.accent }}>
              <BookOpen className="w-3.5 h-3.5" />What I Learned
            </h4>
            <ul className="space-y-1.5">
              {p.learned.map((l, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-white/60">
                  <span style={{ color: `${p.accent}80` }} className="mt-0.5">✦</span>{l}
                </li>
              ))}
            </ul>
          </div>

          {/* Role */}
          <div className="mb-8">
            <h4 className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest mb-2" style={{ color: p.accent }}>
              <Globe className="w-3.5 h-3.5" />My Role
            </h4>
            <p className="text-sm text-white/65">{p.role}</p>
          </div>

          {/* CTA */}
          <div className="flex flex-wrap gap-3 pt-5 border-t" style={{ borderColor: 'rgba(255,255,255,0.07)' }}>
            <motion.a href={p.github} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-sm font-medium text-white transition-all">
              <FaGithub className="w-4 h-4" />View on GitHub
            </motion.a>
            {p.live && (
              <motion.a href={p.live} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all"
                style={{ background: `${p.accent}25`, border: `1px solid ${p.accent}60`, color: p.accent, boxShadow: `0 0 20px ${p.accent}25` }}>
                <ExternalLink className="w-4 h-4" />Live Demo
              </motion.a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

// ─── Project Card (shown in carousel) ─────────────────────────────────────────
const ProjectCard = ({ project: p, isActive, onOpen }) => {
  return (
    <div
      className="relative rounded-3xl overflow-hidden select-none"
      style={{
        background: 'linear-gradient(160deg, rgba(16,16,28,0.97) 0%, rgba(10,10,20,0.99) 100%)',
        border: `1px solid ${isActive ? p.accent + '70' : 'rgba(255,255,255,0.07)'}`,
        boxShadow: isActive
          ? `0 0 0 1px ${p.accent}25, 0 0 50px ${p.glow}, 0 0 100px ${p.glow}50, 0 30px 60px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.06)`
          : '0 20px 60px rgba(0,0,0,0.55)',
        transition: 'border-color 0.5s, box-shadow 0.5s',
      }}
    >
      {/* Gradient top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] z-10"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${p.accent} 30%, rgba(168,85,247,0.9) 60%, ${p.accent} 80%, transparent 100%)`,
          opacity: isActive ? 1 : 0.35,
          transition: 'opacity 0.5s',
        }}
      />

      {/* Glass sheen */}
      <div
        className="absolute top-0 left-0 right-0 h-32 pointer-events-none z-10 rounded-t-3xl"
        style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.035) 0%, transparent 100%)' }}
      />

      {/* Banner */}
      <div
        className="relative w-full overflow-hidden"
        style={{ aspectRatio: '16/9', background: `linear-gradient(135deg, ${p.gradientFrom} 0%, ${p.gradientTo} 100%)` }}
      >
        {/* Grid */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(${p.accent}25 1px, transparent 1px), linear-gradient(90deg, ${p.accent}25 1px, transparent 1px)`,
            backgroundSize: '36px 36px',
            opacity: 0.6,
          }}
        />
        {/* Center glow */}
        <div
          className="absolute inset-0"
          style={{ background: `radial-gradient(ellipse at 50% 60%, ${p.accent}25 0%, transparent 65%)` }}
        />
        {/* Floating icon */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
          <motion.div
            animate={isActive ? { rotate: 360 } : { rotate: 0 }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
            className="w-16 h-16 rounded-2xl flex items-center justify-center"
            style={{
              background: `linear-gradient(135deg, ${p.accent}30, ${p.accent}10)`,
              border: `1px solid ${p.accent}50`,
              boxShadow: isActive ? `0 0 30px ${p.accent}50, 0 0 60px ${p.accent}20` : 'none',
            }}
          >
            <Code2 className="w-7 h-7" style={{ color: p.accent }} />
          </motion.div>
          <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: `${p.accent}90` }}>
            {p.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col gap-3.5">
        {/* Badges */}
        <div className="flex flex-wrap items-center gap-2">
          {p.flagship && <FlagshipPill />}
          <StatusBadge status={p.status} />
        </div>

        {/* Title */}
        <div>
          <h3
            className="text-[22px] font-bold text-white leading-tight"
            style={{ textShadow: isActive ? `0 0 25px ${p.accent}60` : 'none', transition: 'text-shadow 0.5s' }}
          >
            {p.title}
          </h3>
          <p className="text-sm font-medium mt-0.5" style={{ color: `${p.accent}bb` }}>{p.subtitle}</p>
        </div>

        {/* Short desc */}
        <p className="text-[13px] text-white/55 leading-relaxed line-clamp-3">{p.shortDesc}</p>

        {/* Feature chips */}
        <div className="flex flex-wrap gap-1.5">
          {p.chips.map((c) => <FeatureChip key={c} label={c} accent={p.accent} />)}
        </div>

        {/* Tech */}
        <div className="flex flex-wrap gap-1.5">
          {p.tech.map((t) => <TechChip key={t} name={t} />)}
        </div>

        {/* Role */}
        <p className="text-[11px] text-white/35 pt-1 border-t" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
          <span className="font-bold uppercase tracking-wider text-white/25">Role · </span>
          {p.role}
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap gap-2 pt-1">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onOpen && onOpen(p)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold text-white transition-all"
            style={{
              background: `linear-gradient(135deg, ${p.accent}ee, ${p.accent}99)`,
              boxShadow: `0 4px 20px ${p.accent}40`,
            }}
          >
            View Details <ArrowRight className="w-3.5 h-3.5" />
          </motion.button>
          <motion.a
            href={p.github}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium border border-white/12 bg-white/5 hover:bg-white/10 text-white/75 transition-all"
          >
            <FaGithub className="w-3.5 h-3.5" />GitHub
          </motion.a>
          {p.live && (
            <motion.a
              href={p.live}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all"
              style={{ border: `1px solid ${p.accent}45`, color: p.accent, background: `${p.accent}12` }}
            >
              <ExternalLink className="w-3.5 h-3.5" />Live
            </motion.a>
          )}
        </div>
      </div>
    </div>
  );
};

// ─── Coverflow Stage ───────────────────────────────────────────────────────────
const CARD_WIDTH = 520;   // px — active card visual width
const SIDE_OFFSET = 380;  // px — how far side cards move from centre
const SIDE_SCALE = 0.72;
const SIDE_ROTATE_Y = 28; // degrees
const SIDE_OPACITY = 0.55;
const SIDE_BLUR = 2.5;    // px

const CoverflowStage = ({ activeIndex, onOpen, onGoTo }) => {
  const total = PROJECTS.length;

  return (
    <div
      className="relative w-full overflow-visible"
      style={{ height: 760, perspective: '1400px', perspectiveOrigin: '50% 40%' }}
    >
      {PROJECTS.map((project, i) => {
        // Raw offset from active: -2, -1, 0, +1, +2 (wrapped)
        const rawOffset = mod(i - activeIndex + Math.floor(total / 2), total) - Math.floor(total / 2);
        const isActive = rawOffset === 0;
        const absOffset = Math.abs(rawOffset);
        const dir = rawOffset > 0 ? 1 : -1;

        // Cards beyond ±1 are hidden
        const hidden = absOffset > 1;

        const targetX = isActive ? 0 : dir * SIDE_OFFSET;
        const targetScale = isActive ? 1 : SIDE_SCALE;
        const targetRotateY = isActive ? 0 : dir * SIDE_ROTATE_Y;
        const targetOpacity = hidden ? 0 : isActive ? 1 : SIDE_OPACITY;
        const targetBlur = hidden ? 8 : isActive ? 0 : SIDE_BLUR;
        const zIndex = isActive ? 30 : hidden ? 0 : 10;

        return (
          <motion.div
            key={project.id}
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: CARD_WIDTH,
              marginLeft: -(CARD_WIDTH / 2),
              marginTop: -10,           // slight vertical nudge for visual centering
              zIndex,
              transformStyle: 'preserve-3d',
              cursor: isActive ? 'default' : 'pointer',
              pointerEvents: hidden ? 'none' : 'auto',
            }}
            animate={{
              x: targetX,
              y: isActive ? [0, -12, 0] : 0,
              scale: targetScale,
              rotateY: targetRotateY,
              opacity: targetOpacity,
              filter: targetBlur > 0 ? `blur(${targetBlur}px)` : 'blur(0px)',
            }}
            transition={
              isActive
                ? {
                    x: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
                    y: { duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 },
                    scale: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
                    rotateY: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
                    opacity: { duration: 0.4 },
                    filter: { duration: 0.5 },
                  }
                : { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }
            }
            onClick={() => !isActive && onGoTo(i)}
          >
            <ProjectCard project={project} isActive={isActive} onOpen={isActive ? onOpen : undefined} />
          </motion.div>
        );
      })}
    </div>
  );
};

// ─── Nav Button ────────────────────────────────────────────────────────────────
const NavBtn = ({ dir, onClick }) => (
  <motion.button
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.9 }}
    onClick={onClick}
    aria-label={dir === 'left' ? 'Previous' : 'Next'}
    className="flex items-center justify-center w-12 h-12 rounded-full border border-white/12 bg-white/5 backdrop-blur-md text-white/60 hover:text-white hover:border-white/25 hover:bg-white/10 transition-all"
    style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.4)' }}
  >
    {dir === 'left' ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
  </motion.button>
);

// ─── Ambient Blobs ─────────────────────────────────────────────────────────────
const AmbientBlobs = ({ accent }) => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
    <motion.div
      animate={{ x: [0, 50, 0], y: [0, -40, 0] }}
      transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full"
      style={{ background: `radial-gradient(ellipse, ${accent}18 0%, transparent 70%)`, filter: 'blur(60px)' }}
    />
    <motion.div
      animate={{ x: [0, -40, 0], y: [0, 50, 0] }}
      transition={{ duration: 17, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
      className="absolute -bottom-40 -right-40 w-[550px] h-[550px] rounded-full"
      style={{ background: 'radial-gradient(ellipse, rgba(168,85,247,0.14) 0%, transparent 70%)', filter: 'blur(60px)' }}
    />
    <motion.div
      animate={{ scale: [1, 1.12, 1], opacity: [0.5, 0.9, 0.5] }}
      transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] rounded-full"
      style={{ background: `radial-gradient(ellipse, ${accent}09 0%, transparent 65%)`, filter: 'blur(70px)' }}
    />
    {/* Floating particles */}
    {[...Array(10)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute rounded-full"
        style={{
          width: 2 + (i % 2),
          height: 2 + (i % 2),
          left: `${8 + i * 9}%`,
          top: `${15 + (i % 4) * 20}%`,
          background: i % 3 === 0 ? accent : i % 3 === 1 ? 'rgba(168,85,247,0.9)' : 'rgba(6,182,212,0.8)',
          opacity: 0.2,
        }}
        animate={{ y: [0, -30, 0], opacity: [0.1, 0.45, 0.1] }}
        transition={{ duration: 3.5 + i * 0.6, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
      />
    ))}
  </div>
);

// ─── Main Component ────────────────────────────────────────────────────────────
const Projects = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [modal, setModal] = useState(null);
  const total = PROJECTS.length;
  const wheelCooldown = useRef(0);
  const dragStartX = useRef(null);

  const goTo = useCallback((i) => setActiveIndex(mod(i, total)), [total]);
  const prev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);
  const next = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);

  // Keyboard
  useEffect(() => {
    const fn = (e) => {
      if (modal) return;
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }, [prev, next, modal]);

  // Wheel (throttled 700 ms)
  const onWheel = useCallback((e) => {
    if (modal) return;
    const now = Date.now();
    if (now - wheelCooldown.current < 700) return;
    wheelCooldown.current = now;
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (delta > 25) next();
    else if (delta < -25) prev();
  }, [next, prev, modal]);

  // Drag / swipe
  const onPointerDown = (e) => {
    dragStartX.current = e.touches ? e.touches[0].clientX : e.clientX;
  };
  const onPointerUp = (e) => {
    if (dragStartX.current === null) return;
    const endX = e.changedTouches ? e.changedTouches[0].clientX : e.clientX;
    const dx = dragStartX.current - endX;
    if (Math.abs(dx) > 50) dx > 0 ? next() : prev();
    dragStartX.current = null;
  };

  const activeProject = PROJECTS[activeIndex];

  return (
    <section id="projects" className="relative py-24 px-4 sm:px-6 overflow-hidden">

      {/* ── Ambient background (transitions with accent colour) ── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9 }}
          className="absolute inset-0 pointer-events-none"
        >
          <AmbientBlobs accent={activeProject.accent} />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 container mx-auto max-w-7xl">

        {/* ── Section Header ─────────────────────────────────── */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.55 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-5"
            style={{
              background: 'rgba(59,130,246,0.08)',
              border: '1px solid rgba(59,130,246,0.3)',
              backdropFilter: 'blur(12px)',
            }}
          >
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span className="text-sm font-medium text-white/75">Things I've Built</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.55, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6"
            style={{ textShadow: '0 0 50px rgba(255,255,255,0.15)' }}
          >
            Projects
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.55, delay: 0.2 }}
            className="max-w-2xl mx-auto text-white/55 text-lg leading-relaxed"
          >
            Building projects is honestly one of the best ways I have found to grow as a developer.
            Each one has pushed me to learn something I did not know before, whether that was
            figuring out a new framework, debugging a tricky problem or working through a feature
            with a teammate. I enjoy the whole process of taking an idea and turning it into
            something that actually works, and I am looking forward to building a lot more.
          </motion.p>
        </div>

        {/* ── Coverflow Carousel ─────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          onWheel={onWheel}
          onMouseDown={onPointerDown}
          onMouseUp={onPointerUp}
          onTouchStart={onPointerDown}
          onTouchEnd={onPointerUp}
          style={{ userSelect: 'none', touchAction: 'pan-y' }}
        >
          <CoverflowStage
            activeIndex={activeIndex}
            onOpen={setModal}
            onGoTo={goTo}
          />

          {/* ── Controls ─────────────────────────────────────── */}
          <div className="flex flex-col items-center gap-4 mt-6">
            {/* Nav row */}
            <div className="flex items-center gap-5">
              <NavBtn dir="left" onClick={prev} />

              {/* Label + counter */}
              <div className="text-center w-44">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={activeIndex}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="text-sm font-bold text-white/80 truncate"
                  >
                    {activeProject.title}
                  </motion.p>
                </AnimatePresence>
                <p className="text-xs text-white/30 mt-0.5">{activeIndex + 1} / {total}</p>
              </div>

              <NavBtn dir="right" onClick={next} />
            </div>

            {/* Dot indicators */}
            <div className="flex items-center gap-2">
              {PROJECTS.map((_, i) => (
                <motion.button
                  key={i}
                  onClick={() => goTo(i)}
                  aria-label={`Go to project ${i + 1}`}
                  animate={{
                    width: i === activeIndex ? 28 : 8,
                    opacity: i === activeIndex ? 1 : 0.3,
                    backgroundColor: i === activeIndex ? activeProject.accent : 'rgba(255,255,255,0.5)',
                  }}
                  transition={{ duration: 0.35, ease: 'easeInOut' }}
                  className="h-2 rounded-full"
                />
              ))}
            </div>

            <p className="text-xs text-white/20 select-none">
              ← → arrow keys · scroll · drag · click side cards
            </p>
          </div>
        </motion.div>

      </div>

      {/* ── Modal ────────────────────────────────────────────── */}
      <AnimatePresence>
        {modal && <ProjectModal project={modal} onClose={() => setModal(null)} />}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
