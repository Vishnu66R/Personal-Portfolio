import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, Mail, Send, Phone, MapPin, Clock, 
  ExternalLink, User, MessageSquare, AtSign
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiLeetcode, SiHackerrank, SiCodechef } from 'react-icons/si';

const profiles = [
  {
    name: 'GitHub',
    username: '@yourusername',
    description: 'Check out my repositories, contributions, and open-source work.',
    icon: <FaGithub className="w-6 h-6" />,
    link: '#',
    accent: '#ffffff'
  },
  {
    name: 'LinkedIn',
    username: 'Your Name',
    description: 'Connect with me for professional opportunities and networking.',
    icon: <FaLinkedin className="w-6 h-6" />,
    link: '#',
    accent: '#0a66c2'
  },
  {
    name: 'LeetCode',
    username: 'your_leetcode',
    description: 'View my problem-solving skills and algorithmic solutions.',
    icon: <SiLeetcode className="w-6 h-6" />,
    link: '#',
    accent: '#ffa116'
  },
  {
    name: 'HackerRank',
    username: '@your_hackerrank',
    description: 'Explore my competitive programming ranks and achievements.',
    icon: <SiHackerrank className="w-6 h-6" />,
    link: '#',
    accent: '#00ea64'
  },
  {
    name: 'CodeChef',
    username: 'your_codechef',
    description: 'See my participation and ratings in regular coding contests.',
    icon: <SiCodechef className="w-6 h-6" />,
    link: '#',
    accent: '#5B4638'
  },
  {
    name: 'Email',
    username: 'hello@yourdomain.com',
    description: 'Send me a direct email for any professional inquiries.',
    icon: <Mail className="w-6 h-6" />,
    link: 'mailto:#',
    accent: '#ef4444'
  }
];

const directContacts = [
  { icon: <Phone className="w-5 h-5" />, label: 'Phone', value: '+1 (234) 567-890' },
  { icon: <Mail className="w-5 h-5" />, label: 'Email', value: 'hello@yourdomain.com' },
  { icon: <MapPin className="w-5 h-5" />, label: 'Location', value: 'City, Country' },
  { icon: <Clock className="w-5 h-5" />, label: 'Availability', value: 'Actively Looking' }
];

const InputField = ({ icon: Icon, label, type = 'text', textarea = false }) => {
  const [focused, setFocused] = useState(false);
  const InputComp = textarea ? 'textarea' : 'input';

  return (
    <div className="relative mb-5 group">
      <div 
        className={`absolute inset-0 rounded-2xl transition-all duration-300 pointer-events-none border ${
          focused ? 'border-primary/50 shadow-[0_0_15px_rgba(59,130,246,0.3)]' : 'border-white/10 group-hover:border-white/20'
        }`}
      />
      <div className="absolute top-4 left-4 text-white/40 transition-colors duration-300" style={{ color: focused ? '#3b82f6' : '' }}>
        <Icon className="w-5 h-5" />
      </div>
      <InputComp
        type={type}
        placeholder={label}
        rows={textarea ? 4 : undefined}
        className="w-full bg-white/5 rounded-2xl pl-12 pr-4 py-3.5 text-white placeholder-white/30 outline-none transition-all resize-none"
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />
    </div>
  );
};

const Connect = () => {
  return (
    <section id="contact" className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Ambient Lights */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] -translate-y-1/3" />
        <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[120px] translate-y-1/3" />
      </div>

      <div className="relative z-10 container mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 mb-5 bg-primary/5 backdrop-blur-md"
          >
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-white/80">Feel Free to Reach Out</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6"
            style={{ textShadow: '0 0 40px rgba(255,255,255,0.15)' }}
          >
            Let's Connect
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-3xl mx-auto text-white/60 text-lg leading-relaxed"
          >
            Thank you for taking the time to visit my portfolio. I always enjoy meeting new people, learning from others, and discussing all things technology. Whether you want to discuss a potential internship, a placement opportunity, a collaborative project, or simply want to have a conversation about software development, I would be more than happy to connect. Please feel free to reach out through any of the platforms below or send a direct message. I look forward to hearing from you soon!
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 xl:gap-16">
          {/* Left Side: Profiles */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-5"
          >
            <h3 className="text-2xl font-bold text-white mb-2 px-2">Online Profiles</h3>
            {profiles.map((profile, i) => (
              <motion.a
                key={profile.name}
                href={profile.link}
                whileHover={{ y: -4, scale: 1.01 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="relative p-5 rounded-3xl group overflow-hidden border border-white/5 bg-white/5 backdrop-blur-md"
              >
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `radial-gradient(400px circle at 0% 50%, ${profile.accent}15, transparent)` }}
                />
                
                <div className="relative z-10 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-5">
                    <div 
                      className="w-14 h-14 rounded-2xl flex items-center justify-center transition-transform duration-500 group-hover:rotate-12 border border-white/10"
                      style={{ background: `linear-gradient(135deg, ${profile.accent}30, ${profile.accent}10)` }}
                    >
                      <div style={{ color: profile.accent }}>{profile.icon}</div>
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white group-hover:text-glow transition-colors">{profile.name}</h4>
                      <p className="text-sm font-medium" style={{ color: `${profile.accent}aa` }}>{profile.username}</p>
                      <p className="text-sm text-white/50 mt-1 line-clamp-1">{profile.description}</p>
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 border border-white/10 text-white/50 group-hover:text-white group-hover:border-white/20 transition-all flex-shrink-0">
                    <ExternalLink className="w-4 h-4" />
                  </div>
                </div>
              </motion.a>
            ))}
          </motion.div>

          {/* Right Side: Form & Direct */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-8"
          >
            {/* Contact Form */}
            <div className="rounded-3xl p-6 sm:p-8 border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/3" />
              
              <h3 className="text-2xl font-bold text-white mb-6 relative z-10">Send a Message</h3>
              
              <form className="relative z-10" onSubmit={(e) => e.preventDefault()}>
                <InputField icon={User} label="Full Name" />
                <InputField icon={AtSign} label="Email Address" type="email" />
                <InputField icon={MessageSquare} label="Subject" />
                <InputField icon={Mail} label="Message" textarea />

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl text-white font-bold transition-all relative overflow-hidden group border border-primary/50"
                  style={{
                    background: 'linear-gradient(135deg, rgba(59,130,246,0.8), rgba(168,85,247,0.8))',
                    boxShadow: '0 4px 20px rgba(59,130,246,0.3)'
                  }}
                >
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                  <span className="relative z-10">Send Message</span>
                  <Send className="w-5 h-5 relative z-10" />
                </motion.button>
              </form>
            </div>

            {/* Direct Contact Cards */}
            <div className="grid grid-cols-2 gap-4">
              {directContacts.map((contact, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -4 }}
                  className="p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md group relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="text-primary mb-3 group-hover:scale-110 transition-transform origin-left">
                    {contact.icon}
                  </div>
                  <p className="text-xs text-white/50 uppercase tracking-wider font-bold mb-1">{contact.label}</p>
                  <p className="text-sm text-white/90 font-medium truncate">{contact.value}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Connect;
