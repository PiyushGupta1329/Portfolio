import React from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';

const AchievementCard = ({ title, description, year, icon, index }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-100, 100], [10, -10]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-100, 100], [-10, 10]), { stiffness: 300, damping: 30 });

  function handleMouseMove(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(event.clientX - centerX);
    y.set(event.clientY - centerY);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      style={{ rotateX, rotateY, perspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.8 }}
      className="relative group p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-pink-500/30 transition-colors duration-500 overflow-hidden"
    >
      {/* Decorative Glow */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-pink-500/10 blur-3xl rounded-full group-hover:bg-pink-500/20 transition-colors" />
      
      <div className="relative z-10 flex flex-col h-full">
        <div className="flex items-center justify-between mb-6">
          <div className="text-4xl filter drop-shadow-[0_0_10px_rgba(244,114,182,0.5)]">
            {icon}
          </div>
          <span className="text-xs font-black tracking-widest text-[#00E5FF] uppercase bg-[#00E5FF]/10 px-3 py-1 rounded-full">
            {year}
          </span>
        </div>

        <h3 className="text-2xl font-black text-white mb-3 tracking-tight group-hover:text-[#00E5FF] transition-colors">
          {title}
        </h3>
        
        <p className="text-slate-400 text-sm leading-relaxed mb-6 font-medium">
          {description}
        </p>

        <div className="mt-auto pt-6 border-t border-white/5 flex items-center gap-2 group-hover:gap-4 transition-all duration-300">
          <div className="h-0.5 w-8 bg-gradient-to-r from-[#00E5FF] to-pink-500" />
          <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-slate-500">Milestone Reached</span>
        </div>
      </div>
    </motion.div>
  );
};

const Achievements = () => {
  const achievements = [
    {
      title: 'GDG Management',
      description: 'Management core team member at Google Developer Group, leading technical initiatives and community growth.',
      icon: '🏢',
      year: '2024'
    },
    {
      title: 'SIH Winner',
      description: 'Secured first place in Smart India Hackathon 2024, solving critical nationwide challenges with innovative tech.',
      icon: '🏆',
      year: '2024'
    },
    {
      title: 'IEEE Yesist\'12',
      description: 'Emerged as the Prelims Winner of IEEE Yesist\'12, demonstrating excellence in engineering and problem solving.',
      icon: '⚡',
      year: '2024'
    },
    {
      title: 'Science Day Winner',
      description: 'Awarded first place at National Science Day for presenting cutting-edge research and practical applications.',
      icon: '🔬',
      year: '2024'
    },
    {
      title: 'Event Organizer',
      description: 'Successfully organized "Exposition Battle with Reason", coordinating logistics and engaging participants.',
      icon: '🎯',
      year: '2024'
    }
  ];

  return (
    <section id="achievements" className="relative py-24 pb-32">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
          <div className="max-w-xl">
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-[#00E5FF] font-black tracking-widest uppercase text-sm mb-4"
            >
              HALL OF FAME
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-7xl font-black text-white tracking-tighter"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              ACHIEVEMENTS & <br /> RECOGNITION
            </motion.h2>
          </div>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-slate-500 font-medium max-w-xs text-right hidden md:block"
          >
            A collection of milestones that define my journey through tech and leadership.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {achievements.map((item, index) => (
            <AchievementCard key={index} {...item} index={index} />
          ))}
        </div>
      </div>

      {/* Background Decorative Element */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-t from-pink-500/5 to-transparent blur-[120px] -z-10 pointer-events-none" />
    </section>
  );
};

export default Achievements;
