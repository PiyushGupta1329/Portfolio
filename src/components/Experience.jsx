import React from 'react';
import { motion } from 'framer-motion';

const Experience = () => {
  const experiences = [
    {
      role: "Jr. Software Developer",
      company: "Beyowned Solutions",
      location: "Alberta, Canada",
      period: "Jan 2026 – Present",
      description: [
        "Developing and maintaining full-stack features on an ASP.NET Core + React stack, contributing to production systems used across the company's client operations.",
        "Built an invoice automation system, reducing manual processing effort and streamlining billing workflows.",
        "Designed and implemented a multi-tier Role-Based Access Control (RBAC) system, enabling granular permission management across user roles.",
        "Built and documented REST APIs using Swagger/OpenAPI, improving API discoverability and easing frontend-backend integration.",
        "Contributing to Guawwa, a digital customer loyalty platform, working across both backend services and React-based frontend components.",
        "Collaborated in an agile team environment, participating in code reviews, sprint planning, and cross-functional feature delivery."
      ],
      technologies: ["ASP.NET Core", "React", "C#", "SQL", "REST APIs", "Swagger/OpenAPI", "RBAC", "Agile"]
    }
  ];

  return (
    <section id="experience" className="relative py-24 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/3 -right-1/4 w-[500px] h-[500px] bg-[#00E5FF]/5 rounded-full blur-[120px] -z-10 animate-pulse" />
      <div className="absolute bottom-1/3 -left-1/4 w-[600px] h-[600px] bg-pink-500/5 rounded-full blur-[120px] -z-10 animate-pulse" style={{ animationDelay: '3s' }} />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="max-w-3xl mb-16 px-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="h-0.5 w-12 bg-pink-500" />
            <span className="text-pink-400 font-black tracking-[0.3em] uppercase text-xs">Professional Journey</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-8"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            WORK <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-[#00E5FF]">EXPERIENCE</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-slate-400 text-lg font-medium leading-relaxed"
          >
            My professional history in software engineering, developing robust backend solutions and interactive user interfaces.
          </motion.p>
        </div>

        {/* Timeline Layout */}
        <div className="relative max-w-5xl mx-auto mt-12">
          {/* Vertical Center Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-pink-500 via-[#00E5FF]/50 to-transparent -translate-x-1/2" />

          {experiences.map((exp, index) => (
            <div key={index} className="relative flex flex-col md:flex-row justify-between items-stretch mb-12">
              {/* Timeline Connector Dot */}
              <div className="absolute left-4 md:left-1/2 top-6 w-4 h-4 rounded-full bg-slate-950 border-4 border-pink-500 z-20 -translate-x-1/2 shadow-[0_0_15px_rgba(236,72,153,0.5)]" />

              {/* Left Column (Metadata/Date) - visible on Desktop on one side */}
              <div className={`w-full md:w-[45%] flex flex-col justify-center pl-12 md:pl-0 md:text-right ${index % 2 === 0 ? 'md:order-1' : 'md:order-2 md:items-end'}`}>
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="mb-4 md:mb-0"
                >
                  <span className="inline-block px-4 py-1.5 rounded-full bg-pink-500/10 text-pink-400 font-bold text-xs tracking-wider border border-pink-500/20 mb-2">
                    {exp.period}
                  </span>
                  <h4 className="text-slate-400 text-sm font-semibold tracking-wide uppercase mt-1">
                    {exp.location}
                  </h4>
                </motion.div>
              </div>

              {/* Right Column (Card Content) */}
              <div className={`w-full md:w-[45%] pl-12 md:pl-0 ${index % 2 === 0 ? 'md:order-2' : 'md:order-1'}`}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  whileHover={{ y: -5 }}
                  className="relative group glass-panel rounded-2xl p-6 sm:p-8 border border-white/10 hover:border-[#00E5FF]/40 transition-colors duration-300 shadow-xl overflow-hidden"
                >
                  {/* Decorative corner glows */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#00E5FF]/10 to-transparent rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700" />
                  
                  <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-[#00E5FF] transition-colors" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    {exp.role}
                  </h3>
                  
                  <h4 className="text-lg font-bold text-pink-400 mb-6">
                    {exp.company}
                  </h4>

                  <ul className="space-y-3.5 mb-8">
                    {exp.description.map((bullet, bIdx) => (
                      <li key={bIdx} className="text-slate-300 text-sm leading-relaxed flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] mt-2 shrink-0 animate-pulse" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Technology Tags */}
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-bold tracking-wider text-slate-400 bg-slate-900/50 hover:text-white hover:bg-slate-800 border border-white/5 px-2.5 py-1 rounded-md transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
