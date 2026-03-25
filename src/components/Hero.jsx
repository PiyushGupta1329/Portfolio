import { motion } from 'framer-motion'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Sphere } from '@react-three/drei'
import { Suspense } from 'react'

const FloatingGeometry = () => {
  return (
    <Sphere args={[1, 100, 200]} scale={2.5}>
      <meshStandardMaterial
        color="#8b5cf6"
        transparent
        opacity={0.3}
        wireframe
      />
    </Sphere>
  )
}

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen relative flex items-center pt-24 pb-16 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-[128px] -z-10 mix-blend-screen" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[128px] -z-10 mix-blend-screen" />

      {/* 3D Background element - subtle */}
      <div className="absolute inset-0 -z-20 opacity-30 dark:opacity-20 pointer-events-none">
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <Suspense fallback={null}>
            <group rotation={[0.5, 0.5, 0]}>
              <FloatingGeometry />
            </group>
            <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
          </Suspense>
        </Canvas>
      </div>

      <div className="container-max px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="order-2 lg:order-1 text-center lg:text-left flex flex-col items-center lg:items-start"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-block px-4 py-1.5 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 font-medium text-sm mb-6 border border-primary-200 dark:border-primary-800/50"
            >
              Available for new opportunities ✨
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="heading-lg mb-6 leading-[1.1]"
            >
              Hi, I'm <br className="hidden sm:block" />
              <span className="text-gradient">Piyush Gupta</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 mb-10 leading-relaxed max-w-2xl mx-auto lg:mx-0"
            >
              I am a Computer Science Engineering undergraduate who enjoys solving real-world problems by turning ideas into practical systems.
              I approach development through vibe coding, which combines clear thinking, quick iteration, and clean design to build user-focused applications.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            >
              <a href="#projects" className="btn-primary text-center group">
                View My Work
                <span className="inline-block transition-transform group-hover:translate-x-1 ml-2">→</span>
              </a>
              <a href="#contact" className="btn-secondary text-center group">
                Get In Touch
              </a>
            </motion.div>
          </motion.div>

          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="order-1 lg:order-2 flex justify-center lg:justify-end relative"
          >
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
              {/* Decorative Rings */}
              <div className="absolute inset-0 rounded-full border border-primary-200 dark:border-primary-900/50 animate-[spin_10s_linear_infinite]" />
              <div className="absolute inset-4 rounded-full border border-accent/20 dark:border-accent/10 animate-[spin_15s_linear_infinite_reverse]" />

              <div className="absolute inset-8 rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-2xl relative z-20 bg-slate-100 dark:bg-slate-900 animate-float">
                <img
                  src="/images/profile/Profile_me.jpg"
                  alt="Profile"
                  className="w-full h-full object-cover object-center scale-[1.02]"
                  style={{ objectPosition: 'center 20%' }}
                  onError={(e) => {
                    const imageNames = ['profile.jpg', 'profile.png', 'Profile_me.png', 'me.jpg', 'avatar.jpg']
                    const currentSrc = e.target.src

                    for (const name of imageNames) {
                      const newSrc = `/images/profile/${name}`
                      if (!currentSrc.includes(name)) {
                        e.target.src = newSrc
                        return
                      }
                    }

                    e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='320' viewBox='0 0 320 320'%3E%3Crect width='320' height='320' fill='%23f1f5f9'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='16' fill='%2364748b'%3EAdd your photo%3C/text%3E%3C/svg%3E"
                  }}
                />

                {/* Image Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent mix-blend-overlay"></div>
              </div>

              {/* Glow Behind Image */}
              <div className="absolute inset-10 bg-gradient-to-r from-primary-500 to-accent rounded-full blur-2xl opacity-40 animate-pulse -z-10"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Hero
