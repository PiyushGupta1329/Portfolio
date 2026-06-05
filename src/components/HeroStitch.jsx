import React from 'react';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { Float } from '@react-three/drei';

const HeroStitch = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Neon Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/10 blur-[120px] rounded-full" />

      <div className="container mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
        {/* Text Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:w-1/2 text-left"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-block px-4 py-1.5 rounded-full bg-pink-500/10 text-pink-400 font-medium text-sm mb-6 border border-pink-500/20"
          >
            Available for new opportunities ✨
          </motion.div>

          <motion.h1 
            className="text-6xl md:text-8xl font-black mb-6 tracking-tight"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#00E5FF] to-[#f472b6]">
              PIYUSH
            </span>
            <br />
            <span className="text-white">GUPTA</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-lg md:text-xl text-slate-400 mb-8 max-w-xl leading-relaxed"
          >
            Full Stack Developer. 
            Crafting digital ecosystems with <span className="text-[#00E5FF]">precision logic</span> and <span className="text-pink-400">creative fluidity</span>.
          </motion.p>

          <div className="flex flex-wrap gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-[#00E5FF] to-[#f472b6] rounded-xl font-bold text-white shadow-lg shadow-cyan-500/20"
            >
              View Work
            </motion.button>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl font-bold text-white hover:bg-white/10 transition-colors inline-block"
            >
              Get in Touch
            </motion.a>
          </div>
        </motion.div>

        {/* Profile Image & 3D Container */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="lg:w-1/2 flex justify-center relative"
        >
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
            {/* 3D Glass Box Wrapper */}
            <div className="absolute inset-0 preserve-3d animate-spin-slow opacity-20 pointer-events-none">
              <div className="absolute inset-0 bg-cyan-500/20 backdrop-blur-md border border-cyan-500/50 transform translate-z-48" />
              <div className="absolute inset-0 bg-pink-600/20 backdrop-blur-md border border-pink-600/50 transform -translate-z-48" />
            </div>

            {/* Main Profile Image */}
            <div className="absolute inset-8 rounded-full overflow-hidden border-4 border-white/10 shadow-2xl relative z-20 bg-slate-900 animate-float">
              <img
                src="/images/profile/Profile_me.jpg"
                alt="Piyush Gupta"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='320' viewBox='0 0 320 320'%3E%3Crect width='320' height='320' fill='%23131318'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='16' fill='%2364748b'%3EAwaiting Image...%3C/text%3E%3C/svg%3E"
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#131318]/40 to-transparent mix-blend-overlay" />
            </div>

            {/* Glowing Aura */}
            <div className="absolute inset-10 bg-gradient-to-tr from-[#00E5FF] to-[#f472b6] rounded-full blur-3xl opacity-30 animate-pulse -z-10" />
            
            {/* 3D Shapes Canvas (Internal) */}
            <div className="absolute inset-0 pointer-events-none z-30">
              <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
                <ambientLight intensity={0.5} />
                <Float speed={2} rotationIntensity={1} floatIntensity={1} position={[2, 2, 0]}>
                  <mesh>
                    <boxGeometry args={[0.5, 0.5, 0.5]} />
                    <meshStandardMaterial color="#00E5FF" transparent opacity={0.4} />
                  </mesh>
                </Float>
                <Float speed={3} rotationIntensity={2} floatIntensity={2} position={[-2, -2, 0]}>
                  <mesh>
                    <sphereGeometry args={[0.3, 32, 32]} />
                    <meshStandardMaterial color="#f472b6" transparent opacity={0.4} />
                  </mesh>
                </Float>
              </Canvas>
            </div>
          </div>
        </motion.div>
      </div>

    </section>
  );
};

export default HeroStitch;
