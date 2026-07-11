import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, School, Sparkles } from 'lucide-react';

const educationData = [
  {
    id: 1,
    degree: "Bachelor of Technology (B.Tech)",
    major: "Computer Science and Engineering",
    university: "A P J ABDUL KALAM TECHNOLOGICAL UNIVERSITY",
    institution: "COLLEGE OF ENGINEERING PERUMON",
    year: "2023 - 2027",
    score: "CGPA: 9.24 / 10",
    description: "Studying core computer science subjects including Data Structures, Algorithms, Database Management Systems, Operating Systems, Computer Networks, Software Engineering and Web Development while actively building software projects.",
    icon: <GraduationCap className="w-6 h-6" />,
    color: "from-primary",
    side: "left"
  },
  {
    id: 2,
    degree: "Higher Secondary Education (Class XII)",
    major: "CENTRAL BOARD OF SECONDARY EDUCATION",
    university: "",
    institution: "T K M CENTENARY PUBLIC SCHOOL",
    year: "Year: 2023",
    score: "Marks: 84%",
    description: "Completed higher secondary education with a strong foundation in Mathematics and Computer Science.",
    icon: <BookOpen className="w-6 h-6" />,
    color: "from-secondary",
    side: "right"
  },
  {
    id: 3,
    degree: "Secondary Education (Class X)",
    major: "CENTRAL BOARD OF SECONDARY EDUCATION",
    university: "",
    institution: "T K M CENTENARY PUBLIC SCHOOL",
    year: "Year: 2021",
    score: "Marks: 94%",
    description: "Built a solid academic foundation and developed an early interest in computers and technology.",
    icon: <School className="w-6 h-6" />,
    color: "from-accent",
    side: "left"
  }
];

const Education = () => {
  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="container mx-auto max-w-5xl">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/30 mb-4"
          >
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary-50">My Academic Journey</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-glow"
          >
            Education
          </motion.h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Animated Glowing Vertical Line */}
          <div className="absolute left-8 sm:left-1/2 top-0 bottom-0 w-0.5 bg-white/10 -translate-x-1/2 overflow-hidden">
            <motion.div 
              initial={{ top: "-100%" }}
              whileInView={{ top: "100%" }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 2, ease: "linear", repeat: Infinity }}
              className="absolute w-full h-1/3 bg-gradient-to-b from-transparent via-primary to-transparent opacity-50"
            ></motion.div>
          </div>

          <div className="space-y-12">
            {educationData.map((item, index) => {
              const isLeft = item.side === 'left';
              
              return (
                <div key={item.id} className="relative flex flex-col sm:flex-row items-start justify-center group">
                  
                  {/* Timeline Node Icon (Center) */}
                  <motion.div 
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="absolute left-8 sm:left-1/2 -translate-x-1/2 mt-6 sm:mt-0 w-12 h-12 rounded-full glass border border-white/20 flex items-center justify-center z-10 text-white/80 group-hover:text-white group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all bg-background"
                  >
                    {item.icon}
                  </motion.div>

                  {/* Card Content Container */}
                  <div className={`w-full sm:w-1/2 pl-24 pr-4 sm:px-12 flex ${isLeft ? 'sm:justify-end sm:pr-12 sm:pl-0' : 'sm:justify-start sm:pl-12 sm:pr-0'}`}>
                    
                    <motion.div
                      initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, type: "spring", bounce: 0.3 }}
                      whileHover={{ y: -5 }}
                      className="w-full max-w-lg relative"
                    >
                      {/* Subtle background glow attached to the card */}
                      <div className={`absolute -inset-1 bg-gradient-to-r ${item.color} to-transparent opacity-0 group-hover:opacity-20 blur-lg transition-opacity duration-500 rounded-2xl`}></div>
                      
                      <div className="glass-card p-6 sm:p-8 rounded-2xl border-white/10 group-hover:border-white/20 transition-all relative">
                        {/* Connecting Line from card to node on Desktop */}
                        <div className={`hidden sm:block absolute top-6 w-12 h-px bg-white/10 ${isLeft ? '-right-12' : '-left-12'}`}></div>
                        
                        <div className="flex flex-col gap-2">
                          <h3 className="text-xl sm:text-2xl font-bold text-white/90 group-hover:text-white transition-colors">
                            {item.degree}
                          </h3>
                          {item.major && (
                            <h4 className="text-lg font-medium text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                              {item.major}
                            </h4>
                          )}
                          {item.university && (
                            <h5 className="text-sm font-semibold text-white/80">
                              {item.university}
                            </h5>
                          )}
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between text-sm text-white/60 font-medium mt-2 gap-1 sm:gap-0">
                            <span className="flex items-center gap-1.5">
                              <School className="w-4 h-4" /> {item.institution}
                            </span>
                            <span>{item.year}</span>
                          </div>
                          
                          <div className="inline-block mt-3 px-3 py-1 rounded-md bg-white/5 border border-white/10 w-max text-sm font-semibold text-accent shadow-inner">
                            {item.score}
                          </div>
                          
                          <p className="mt-4 text-white/70 leading-relaxed text-sm sm:text-base">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                  
                  {/* Empty div for the other side of the timeline to maintain spacing */}
                  <div className={`hidden sm:block w-1/2 ${isLeft ? 'order-last' : 'order-first'}`}></div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Education;
