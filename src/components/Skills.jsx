import React from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';

const SkillCard = ({ name, index }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-60, 60], [15, -15]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-60, 60], [-15, 15]), { stiffness: 300, damping: 30 });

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
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.5 }}
      whileHover={{ y: -5 }}
      className="relative group cursor-default"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#00E5FF]/20 to-pink-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative glass-panel rounded-2xl p-5 border border-white/10 hover:border-[#00E5FF]/40 transition-colors duration-300 flex flex-col items-center justify-center gap-3 overflow-hidden">
        {/* Animated Background Ornament */}
        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-[#00E5FF]/5 to-transparent rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700" />
        
        <div className="w-10 h-10 rounded-full bg-slate-900/50 flex items-center justify-center border border-white/5 group-hover:border-[#00E5FF]/30 transition-colors shadow-inner">
          <div className="w-2 h-2 rounded-full bg-[#00E5FF] animate-pulse" />
        </div>
        
        <span className="text-sm font-bold tracking-wider text-slate-300 group-hover:text-white transition-colors">
          {name}
        </span>
        
        <div className="w-full h-0.5 bg-white/5 mt-2 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: "100%" }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 + 0.5, duration: 1 }}
            className="h-full bg-gradient-to-r from-[#00E5FF] to-pink-500 opacity-30" 
          />
        </div>
      </div>
    </motion.div>
  );
};

const Skills = () => {
  const categories = [
    {
      title: "Backend & Systems",
      skills: ["C#", "ASP.NET Core", "Java", "Spring Boot", "SQL", "REST APIs", "Swagger / OpenAPI", "RBAC"]
    },
    {
      title: "Frontend & Web",
      skills: ["React.js", "JavaScript", "HTML", "CSS", "Tailwind CSS"]
    },
    {
      title: "Cloud & DevOps",
      skills: ["AWS", "Google Cloud", "Agile", "Hibernate", "Maven", "Git"]
    },
    {
      title: "Innovation & Workflow",
      skills: ["Prompt Engineering", "Vibe Coding", "Leadership", "Project Management"]
    }
  ];

  return (
    <section id="skills" className="relative py-24 pb-32 overflow-hidden">
      {/* Dynamic Background Glows */}
      <div className="absolute top-1/4 -left-1/4 w-[600px] h-[600px] bg-[#00E5FF]/5 rounded-full blur-[120px] -z-10 animate-pulse" />
      <div className="absolute bottom-1/4 -right-1/4 w-[500px] h-[500px] bg-pink-500/5 rounded-full blur-[120px] -z-10 animate-pulse" style={{ animationDelay: '2s' }} />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mb-16 px-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="h-0.5 w-12 bg-[#00E5FF]" />
            <span className="text-[#00E5FF] font-black tracking-[0.3em] uppercase text-xs">Architectural Stack</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-8"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            TECHNICAL <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00E5FF] to-pink-500">ARSENAL</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-slate-400 text-lg font-medium leading-relaxed"
          >
            A curated collection of tools and technologies I use to architect high-performance solutions and intuitive user experiences.
          </motion.p>
        </div>

        <div className="flex flex-col gap-16">
          {categories.map((cat, catIdx) => (
            <div key={catIdx} className="relative">
              <motion.h3
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-white/40 text-xs font-black tracking-[0.4em] uppercase mb-8 ml-4 flex items-center gap-4"
              >
                {cat.title}
                <div className="flex-1 h-px bg-white/5" />
              </motion.h3>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
                {cat.skills.map((skill, i) => (
                  <SkillCard key={skill} name={skill} index={i + (catIdx * 6)} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
