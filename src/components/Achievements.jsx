import React from 'react';
import { motion } from 'framer-motion';
import { 
  Trophy, Medal, Star, Rocket, Users, Code,
  ExternalLink, Sparkles, Calendar, ChevronRight
} from 'lucide-react';

const achievements = [
  {
    id: 1,
    title: 'Top 3 Finalist in University Hackathon',
    category: 'Competition',
    year: '2025',
    description: 'Collaborated with a team of 4 to build an AI-powered study companion within 48 hours. Won 3rd place out of 50+ participating teams.',
    icon: <Trophy className="w-6 h-6 text-yellow-400" />,
    accent: '#facc15',
    link: '#'
  },
  {
    id: 2,
    title: "Dean's Merit List",
    category: 'Academic',
    year: '2024',
    description: 'Awarded for maintaining a GPA within the top 5% of the Computer Science graduating class for two consecutive semesters.',
    icon: <Medal className="w-6 h-6 text-blue-400" />,
    accent: '#60a5fa',
    link: null
  },
  {
    id: 3,
    title: 'Open Source Contribution',
    category: 'Technical',
    year: '2024',
    description: 'Successfully merged pull requests to popular open-source React libraries, fixing core bugs and improving accessibility.',
    icon: <Code className="w-6 h-6 text-emerald-400" />,
    accent: '#34d399',
    link: '#'
  },
  {
    id: 4,
    title: 'Launched THINK-BUS MVP',
    category: 'Projects',
    year: '2025',
    description: 'Successfully deployed the initial version of the campus bus routing system, gaining active usage from over 500 students in the first week.',
    icon: <Rocket className="w-6 h-6 text-purple-400" />,
    accent: '#c084fc',
    link: '#'
  },
  {
    id: 5,
    title: 'Lead Organizer - Tech Symposium',
    category: 'Leadership',
    year: '2024',
    description: 'Spearheaded the logistics and technical workshops for the annual university tech symposium, hosting over 1,000 attendees.',
    icon: <Users className="w-6 h-6 text-orange-400" />,
    accent: '#fb923c',
    link: null
  },
  {
    id: 6,
    title: '100 Days of Code Challenge',
    category: 'Technical',
    year: '2023',
    description: 'Consistently coded and documented learning progress every day for 100 days, focusing on algorithms and modern web frameworks.',
    icon: <Star className="w-6 h-6 text-cyan-400" />,
    accent: '#22d3ee',
    link: '#'
  }
];

const AchievementCard = ({ achievement, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5, scale: 1.01 }}
      className="relative rounded-3xl p-6 group break-inside-avoid mb-6"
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
          background: `radial-gradient(400px circle at 50% 0%, ${achievement.accent}10, transparent)`
        }}
      />
      
      {/* Animated side border line */}
      <div 
        className="absolute top-6 bottom-6 left-0 w-[2px] rounded-r-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `linear-gradient(180deg, transparent 0%, ${achievement.accent} 50%, transparent 100%)`
        }}
      />

      <div className="relative z-10">
        {/* Header: Icon and Category */}
        <div className="flex justify-between items-start mb-5">
          <motion.div 
            whileHover={{ rotate: [0, -15, 15, -15, 0] }}
            transition={{ duration: 0.6 }}
            className="w-12 h-12 rounded-2xl flex items-center justify-center border border-white/10"
            style={{ 
              background: `linear-gradient(135deg, ${achievement.accent}30, ${achievement.accent}10)`,
              boxShadow: `0 4px 20px ${achievement.accent}20`
            }}
          >
            {achievement.icon}
          </motion.div>

          <span 
            className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border"
            style={{ 
              background: `${achievement.accent}15`,
              borderColor: `${achievement.accent}30`,
              color: achievement.accent 
            }}
          >
            {achievement.category}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-white mb-3 leading-snug group-hover:text-glow transition-all">
          {achievement.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-white/60 leading-relaxed mb-5">
          {achievement.description}
        </p>

        {/* Footer: Date & Link */}
        <div className="flex items-center justify-between pt-4 border-t border-white/5">
          <div className="flex items-center gap-2 text-xs font-semibold text-white/40">
            <Calendar className="w-3.5 h-3.5" />
            {achievement.year}
          </div>

          {achievement.link && (
            <motion.a
              href={achievement.link}
              whileHover={{ x: 3 }}
              className="flex items-center gap-1 text-xs font-semibold transition-colors"
              style={{ color: achievement.accent }}
            >
              Details
              <ChevronRight className="w-3.5 h-3.5" />
            </motion.a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const Achievements = () => {
  return (
    <section id="achievements" className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Ambient Lights */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 right-0 w-[450px] h-[450px] bg-indigo-500/10 rounded-full blur-[120px] translate-x-1/3 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-fuchsia-500/10 rounded-full blur-[100px] -translate-x-1/4 translate-y-1/4" />
      </div>

      <div className="relative z-10 container mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-indigo-500/30 mb-5"
            style={{ background: 'rgba(99,102,241,0.08)', backdropFilter: 'blur(12px)' }}
          >
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span className="text-sm font-medium text-white/80">Milestones Along My Journey</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6"
            style={{ textShadow: '0 0 40px rgba(255,255,255,0.15)' }}
          >
            Achievements
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-3xl mx-auto text-white/60 text-lg leading-relaxed"
          >
            Every achievement represents a meaningful step in my learning journey. Whether it's successfully completing a complex project, earning a new certification, or participating in a technical competition, each experience has shaped how I approach problem-solving and software development. I view these milestones not as final destinations, but as checkpoints that reflect my dedication and hard work. I know there is always room to learn, grow, and improve, and I genuinely look forward to tackling new challenges and achieving much more in the future.
          </motion.p>
        </div>

        {/* Masonry Layout Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
          {achievements.map((achievement, index) => (
            <AchievementCard key={achievement.id} achievement={achievement} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
