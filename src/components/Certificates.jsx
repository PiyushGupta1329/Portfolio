import { motion } from 'framer-motion'
import { useState } from 'react'
import CertificateModal from './CertificateModal'

const Certificates = () => {
  const [showAll, setShowAll] = useState(false)
  const [selectedCert, setSelectedCert] = useState(null)

  const allCertificates = [
    { title: 'Smart India Hackathon (SIH)', issuer: 'Government of India', date: '2024', image: '/images/certificates/SIH.png' },
    { title: 'YESIST Prelims', issuer: 'IEEE Foundation', date: '2025', image: '/images/certificates/YESIST_prelims.png' },
    { title: 'AWS Cloud Operations', issuer: 'Amazon Web Services', date: '2025', image: '/images/certificates/AWS_CLoud_operations.png' },
    { title: 'YESIST Finale', issuer: 'IEEE Foundation', date: '2025', image: '/images/certificates/Yesist_finale.png' },
    { title: 'AceHack Competition', issuer: 'AceHack', date: '2024', image: '/images/certificates/AceHack.png' },
    { title: 'Build With India', issuer: 'Build With India', date: '2024', image: '/images/certificates/BuildWithIndia.png' },
    { title: 'Google Cloud Study JAM', issuer: 'Google Cloud', date: '2023', image: '/images/certificates/GoogleCloud_JAm.png' },
    { title: 'GD Talkathon', issuer: 'CGC, Landran', date: '2023', image: '/images/certificates/GD_talkathon.png' },
    { title: 'Marpu Foundation', issuer: 'Marpu Foundation', date: '2024', image: '/images/certificates/Marpu.png' },
    { title: 'Java Programming', issuer: 'SoloLearn', date: '2024', image: '/images/certificates/Java_sololearn.png' },
    { title: 'Python Programming', issuer: 'SoloLearn', date: '2024', image: '/images/certificates/Python_sololearn.png' },
    { title: 'HTML Fundamentals', issuer: 'SoloLearn', date: '2024', image: '/images/certificates/sololearn_html.jpg' },
    { title: 'Prompt Engineering', issuer: 'SoloLearn', date: '2025', image: '/images/certificates/Prompt_sololearn.png' },
    { title: 'Vibe Coding', issuer: 'SoloLearn', date: '2025', image: '/images/certificates/Vibe_Sololearn.png' }
  ]

  const displayedCertificates = showAll
    ? allCertificates
    : allCertificates.slice(0, 3)

  return (
    <section id="certificates" className="section-padding relative">
      <div className="container-max">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-1.5 rounded-full bg-slate-200 dark:bg-slate-800 text-primary-600 dark:text-primary-400 font-medium text-sm mb-4">
            Qualifications
          </div>
          <h2 className="heading-md mb-4">
            Licenses & <span className="text-gradient">Certifications</span>
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Professional development and verified skills
          </p>
        </motion.div>

        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {displayedCertificates.map(cert => (
            <motion.div
              key={cert.title}
              layout
              whileHover={{ y: -5, scale: 1.02 }}
              onClick={() => setSelectedCert(cert)}
              className="card cursor-pointer overflow-hidden flex flex-col group p-0 sm:p-0"
            >
              <div
                className="relative h-48 overflow-hidden bg-slate-100 dark:bg-slate-800"
                onContextMenu={(e) => e.preventDefault()}
              >
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover select-none pointer-events-none transition-transform duration-500 group-hover:scale-110"
                  draggable={false}
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/20 transition-colors duration-300 flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 bg-white/90 dark:bg-slate-900/90 text-slate-900 dark:text-white px-4 py-2 rounded-lg font-medium shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 backdrop-blur-sm">
                    View Certificate
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors line-clamp-1">{cert.title}</h3>
                <p className="text-sm font-medium text-primary-600 dark:text-primary-400 mb-2">{cert.issuer}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                  Issued {cert.date}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* VIEW ALL BUTTON */}
        <motion.div
          layout
          className="text-center mt-12"
        >
          <button
            onClick={() => setShowAll(!showAll)}
            className="btn-secondary"
          >
            {showAll ? 'Show Less' : `View All Certificates (${allCertificates.length})`}
          </button>
        </motion.div>
      </div>

      {/* MODAL */}
      <CertificateModal
        cert={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </section>
  )
}

export default Certificates
