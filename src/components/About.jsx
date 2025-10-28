import { motion } from 'framer-motion';
import { useState } from 'react';

const About = () => {
  const [activeTab, setActiveTab] = useState('skills');

  const skills = [
    { name: 'React.js', level: 90, color: 'from-blue-400 to-cyan-400' },
    { name: 'JavaScript', level: 85, color: 'from-yellow-400 to-orange-400' },
    { name: 'Tailwind CSS', level: 88, color: 'from-teal-400 to-green-400' },
    { name: 'UI/UX Design', level: 75, color: 'from-purple-400 to-pink-400' },
    { name: 'Node.js', level: 70, color: 'from-green-400 to-emerald-400' },
    { name: 'Git/GitHub', level: 80, color: 'from-gray-400 to-gray-600' }
  ];

  const experience = [
    {
      period: '2023 - Sekarang',
      role: 'Frontend Developer',
      company: 'PT. Tech Indonesia',
      description: 'Mengembangkan aplikasi web modern dengan React.js dan memperbaiki performa aplikasi hingga 40%'
    },
    {
      period: '2022 - 2023',
      role: 'Junior Web Developer',
      company: 'Digital Agency Creative',
      description: 'Membuat website untuk klien dengan teknologi HTML, CSS, JavaScript, dan WordPress'
    },
    {
      period: '2021 - 2022',
      role: 'UI/UX Designer',
      company: 'Startup Teknologi',
      description: 'Merancang antarmuka pengguna untuk aplikasi mobile dan web menggunakan Figma'
    }
  ];

  const education = [
    {
      period: '2025',
      degree: 'S1 Teknik Informatika',
      institution: 'Universitas Dian Nuswantoro',
      description: 'GPA: 3.75/4.00 | UKM: Pencak Silat | Ormawa : Doscom '
    },
    {
      period: '2022 - 2025',
      degree: 'SMA IPA',
      institution: 'MAN 1 Kudus',
      description: 'Organisasi: OSIS (Organisasi Siswa Intra Sekolah)'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section id="about" className="relative py-20 rounded-t-3xl rounded-b-3xl">
      {/* Full-width background */}
      <div className="full-width-section absolute inset-0 bg-linear-to-br from-slate-900 to-zinc-800/80 rounded-t-3xl rounded-b-3xl -z-10"></div>
      
      {/* Content container with better spacing */}
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-6 sm:mb-8 md:mb-12 lg:mb-16"
        >
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-2 sm:mb-4">
            Tentang <span className="relative inline-block">
              <span className="bg-linear-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Saya</span>
              <span className="absolute inset-0 bg-linear-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent animate-shimmer bg-size-[200%_100%] opacity-20"></span>
            </span>
          </h2>
          <p className="text-zinc-400 text-xs sm:text-sm md:text-base">
            Saya seorang frontend developer yang passionate dengan desain dan pengalaman pengguna yang luar biasa
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-center">
          {/* Left Content - Text */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-4 md:space-y-6"
          >
            <motion.p variants={itemVariants} className="text-zinc-300 leading-relaxed text-base sm:text-lg">
              Hai! Saya <span className="text-white font-semibold">Yunida Aulia Khoirun Nisa</span>, seorang mahasiswa di UDINUS Semarang. Dengan pengalaman lebih dari 3 tahun dalam industri web development, saya telah membantu berbagai perusahaan dan startup untuk menciptakan pengalaman digital yang memorable.
            </motion.p>

            <motion.p variants={itemVariants} className="text-zinc-300 leading-relaxed text-base sm:text-lg">
              Fokus utama saya adalah menggabungkan estetika yang menarik dengan fungsionalitas yang optimal. Saya percaya bahwa website yang baik tidak hanya harus terlihat indah, tetapi juga harus memberikan pengalaman pengguna yang seamless dan intuitif.
            </motion.p>

            <motion.div 
              variants={itemVariants} 
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-2 sm:pt-4"
            >
              <motion.div 
                whileHover={{ scale: 1.03, y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-zinc-800/50 p-3 sm:p-4 rounded-2xl border border-zinc-700 hover:border-blue-500/50 transition-all duration-300"
              >
                <h4 className="text-white font-semibold text-sm sm:text-base mb-1 sm:mb-2">🎯 Fokus</h4>
                <p className="text-zinc-400 text-xs sm:text-sm">Frontend Development & UI/UX Design</p>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.03, y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-zinc-800/50 p-3 sm:p-4 rounded-2xl border border-zinc-700 hover:border-purple-500/50 transition-all duration-300"
              >
                <h4 className="text-white font-semibold text-sm sm:text-base mb-1 sm:mb-2">📍 Lokasi</h4>
                <p className="text-zinc-400 text-xs sm:text-sm">Semarang, Indonesia</p>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.03, y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-zinc-800/50 p-3 sm:p-4 rounded-2xl border border-zinc-700 hover:border-green-500/50 transition-all duration-300"
              >
                <h4 className="text-white font-semibold text-sm sm:text-base mb-1 sm:mb-2">💼 Status</h4>
                <p className="text-zinc-400 text-xs sm:text-sm">Open to Freelance Projects</p>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.03, y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-zinc-800/50 p-3 sm:p-4 rounded-2xl border border-zinc-700 hover:border-pink-500/50 transition-all duration-300"
              >
                <h4 className="text-white font-semibold text-sm sm:text-base mb-1 sm:mb-2">🌐 Remote</h4>
                <p className="text-zinc-400 text-xs sm:text-sm">Available for Remote Work</p>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right Content - Interactive Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-zinc-800/30 rounded-3xl p-4 sm:p-6 border border-zinc-700"
          >
            {/* Tabs */}
            <div className="flex flex-wrap gap-1 sm:gap-2 mb-3 sm:mb-6">
              {[
                { id: 'skills', label: 'Skills', icon: '💡' },
                { id: 'experience', label: 'Pengalaman', icon: '💼' },
                { id: 'education', label: 'Pendidikan', icon: '🎓' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 py-1 px-2 sm:py-2 sm:px-4 rounded-2xl font-medium transition-all duration-300 text-xs sm:text-sm ${
                    activeTab === tab.id
                      ? 'bg-linear-to-r from-blue-500 to-purple-500 text-white'
                      : 'bg-zinc-700/50 text-zinc-400 hover:text-white'
                  }`}
                >
                  <span className="mr-1 sm:mr-2 text-sm">{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="min-h-[150px] sm:min-h-[200px] md:min-h-[300px]">
              {activeTab === 'skills' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-2 sm:space-y-4"
                >
                  {skills.map((skill, index) => (
                    <div key={skill.name} className="space-y-1 sm:space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-white font-medium text-sm sm:text-base">{skill.name}</span>
                        <span className="text-zinc-400 text-xs sm:text-sm">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-zinc-700 rounded-full h-1.5 sm:h-2">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${skill.level}%` }}
                          transition={{ duration: 1, delay: index * 0.1 }}
                          className={`h-1.5 sm:h-2 rounded-full bg-linear-to-r ${skill.color}`}
                        />
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === 'experience' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-2 sm:space-y-4"
                >
                  {experience.map((exp, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-zinc-800/50 p-2 sm:p-4 rounded-2xl border border-zinc-700"
                    >
                      <div className="flex items-start gap-2 sm:gap-3">
                        <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 shrink-0"></div>
                        <div className="flex-1">
                          <h4 className="text-white font-semibold text-sm sm:text-base">{exp.role}</h4>
                          <p className="text-blue-400 text-xs sm:text-sm">{exp.company}</p>
                          <p className="text-zinc-500 text-xs sm:text-xs mb-1 sm:mb-2">{exp.period}</p>
                          <p className="text-zinc-400 text-xs sm:text-sm">{exp.description}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}

              {activeTab === 'education' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-2 sm:space-y-4"
                >
                  {education.map((edu, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-zinc-800/50 p-2 sm:p-4 rounded-2xl border border-zinc-700"
                    >
                      <div className="flex items-start gap-2 sm:gap-3">
                        <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 shrink-0"></div>
                        <div className="flex-1">
                          <h4 className="text-white font-semibold text-sm sm:text-base">{edu.degree}</h4>
                          <p className="text-purple-400 text-xs sm:text-sm">{edu.institution}</p>
                          <p className="text-zinc-500 text-xs sm:text-xs mb-1 sm:mb-2">{edu.period}</p>
                          <p className="text-zinc-400 text-xs sm:text-sm">{edu.description}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;