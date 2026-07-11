import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Network, Box, Database, Cpu, Globe, Code2, Code, Layout, Server, DatabaseZap, Wrench, GraduationCap } from 'lucide-react';
import { 
  FaJava, FaPython, FaHtml5, FaCss3Alt, FaReact, FaBootstrap, 
  FaNodeJs, FaGitAlt, FaGithub, FaDatabase 
} from 'react-icons/fa';
import { 
  SiC, SiCplusplus, SiJavascript, SiGo, SiTailwindcss, SiFastapi, 
  SiPostgresql, SiSupabase, SiMysql,
  SiPostman, SiVite, SiFigma
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';

const skillCategories = [
  {
    title: "Programming Languages",
    icon: <Code className="w-5 h-5 text-primary" />,
    accent: "border-primary/20 hover:border-primary/40",
    skills: [
      { name: "Java",       icon: <FaJava className="w-8 h-8" />,       color: "text-[#f89820]" },
      { name: "Python",     icon: <FaPython className="w-8 h-8" />,     color: "text-[#3776ab]" },
      { name: "C",          icon: <SiC className="w-8 h-8" />,          color: "text-[#a8b9cc]" },
      { name: "C++",        icon: <SiCplusplus className="w-8 h-8" />,  color: "text-[#00599c]" },
      { name: "SQL",        icon: <FaDatabase className="w-8 h-8" />,   color: "text-[#f29111]" },
      { name: "JavaScript", icon: <SiJavascript className="w-8 h-8" />, color: "text-[#f7df1e]" },
      { name: "Go",         icon: <SiGo className="w-8 h-8" />,         color: "text-[#00add8]" },
    ]
  },
  {
    title: "Frontend Development",
    icon: <Layout className="w-5 h-5 text-secondary" />,
    accent: "border-secondary/20 hover:border-secondary/40",
    skills: [
      { name: "HTML5",       icon: <FaHtml5 className="w-8 h-8" />,      color: "text-[#e34f26]" },
      { name: "CSS3",        icon: <FaCss3Alt className="w-8 h-8" />,     color: "text-[#1572b6]" },
      { name: "React.js",    icon: <FaReact className="w-8 h-8" />,       color: "text-[#61dafb]" },
      { name: "Bootstrap",   icon: <FaBootstrap className="w-8 h-8" />,   color: "text-[#7952b3]" },
      { name: "Tailwind CSS",icon: <SiTailwindcss className="w-8 h-8" />, color: "text-[#06b6d4]" },
    ]
  },
  {
    title: "Backend Development",
    icon: <Server className="w-5 h-5 text-accent" />,
    accent: "border-accent/20 hover:border-accent/40",
    skills: [
      { name: "FastAPI", icon: <SiFastapi className="w-8 h-8" />, color: "text-[#009688]" },
      { name: "Node.js", icon: <FaNodeJs className="w-8 h-8" />, color: "text-[#339933]" },
    ]
  },
  {
    title: "Databases",
    icon: <DatabaseZap className="w-5 h-5 text-primary" />,
    accent: "border-primary/20 hover:border-primary/40",
    skills: [
      { name: "PostgreSQL", icon: <SiPostgresql className="w-8 h-8" />, color: "text-[#4169e1]" },
      { name: "Supabase",   icon: <SiSupabase className="w-8 h-8" />,   color: "text-[#3ecf8e]" },
      { name: "MySQL",      icon: <SiMysql className="w-8 h-8" />,      color: "text-[#4479a1]" },
    ]
  },
  {
    title: "Tools & Platforms",
    icon: <Wrench className="w-5 h-5 text-secondary" />,
    accent: "border-secondary/20 hover:border-secondary/40",
    skills: [
      { name: "Git",     icon: <FaGitAlt className="w-8 h-8" />,   color: "text-[#f05032]" },
      { name: "GitHub",  icon: <FaGithub className="w-8 h-8" />,   color: "text-white" },
      { name: "VS Code", icon: <VscVscode className="w-8 h-8" />,  color: "text-[#007acc]" },
      { name: "Postman", icon: <SiPostman className="w-8 h-8" />,  color: "text-[#ff6c37]" },
      { name: "Vite",    icon: <SiVite className="w-8 h-8" />,     color: "text-[#646cff]" },
      { name: "Figma",   icon: <SiFigma className="w-8 h-8" />,    color: "text-[#f24e1e]" },
    ]
  },
  {
    title: "Core Computer Science",
    icon: <GraduationCap className="w-5 h-5 text-accent" />,
    accent: "border-accent/20 hover:border-accent/40",
    skills: [
      { name: "Data Structures & Algorithms",  icon: <Network className="w-8 h-8" />,  color: "text-primary" },
      { name: "Object-Oriented Programming",   icon: <Box className="w-8 h-8" />,      color: "text-secondary" },
      { name: "Database Management Systems",   icon: <Database className="w-8 h-8" />, color: "text-accent" },
      { name: "Operating Systems",             icon: <Cpu className="w-8 h-8" />,      color: "text-primary" },
      { name: "Computer Networks",             icon: <Globe className="w-8 h-8" />,    color: "text-secondary" },
      { name: "Software Engineering",          icon: <Code2 className="w-8 h-8" />,    color: "text-accent" },
    ]
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } }
};

const Skills = () => {
  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 relative z-10">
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
            <span className="text-sm font-medium text-secondary-50">Technologies I Work With</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-glow mb-6"
          >
            Skills
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-2xl mx-auto text-white/70 text-lg leading-relaxed"
          >
            Over the past few years, I have been picking up different technologies and using
            them to build projects that solve real problems. Each project taught me something
            new and helped me get better at breaking down complex challenges. I genuinely
            enjoy the process of learning, whether it is picking up a new framework, reading
            through documentation, or figuring out why something is not working. I am always
            open to learning new tools and technologies, and I enjoy working both on my own
            and as part of a team when building software.
          </motion.p>
        </div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className={`glass-card rounded-3xl p-6 sm:p-8 border transition-colors flex flex-col h-full ${category.accent}`}
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                  {category.icon}
                </div>
                <h3 className="text-lg font-semibold text-white/90 leading-tight">
                  {category.title}
                </h3>
              </div>

              {/* Technology Grid */}
              <div className="grid grid-cols-3 gap-3">
                {category.skills.map((tech, techIdx) => (
                  <motion.div
                    key={techIdx}
                    whileHover={{ y: -4, scale: 1.06 }}
                    transition={{ type: "spring", stiffness: 350, damping: 20 }}
                    className="flex flex-col items-center justify-center gap-2.5 p-3 rounded-2xl glass hover:bg-white/10 border border-transparent hover:border-white/20 transition-all group cursor-default"
                  >
                    <div className={`${tech.color} opacity-75 group-hover:opacity-100 transition-all duration-300 group-hover:drop-shadow-[0_0_8px_currentColor]`}>
                      {tech.icon}
                    </div>
                    <span className="text-[11px] font-medium text-white/55 group-hover:text-white/90 transition-colors text-center leading-tight">
                      {tech.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Skills;
