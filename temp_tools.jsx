import { listTools } from '../data';
import { motion } from 'framer-motion';
import { useState } from 'react';

const Tools = () => {
  const [filter, setFilter] = useState('all');

  const categories = ['all', 'Framework', 'Language', 'Code Editor', 'Design App', 'Repository', 'Javascript Runtime'];

  const filteredTools = filter === 'all'
    ? listTools
    : listTools.filter(tool => tool.ket === filter);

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
    <section id="tools" className="relative py-20 rounded-t-3xl rounded-b-3xl">
      {/* Full-width background */}
      <div className="full-width-section absolute inset-0 bg-linear-to-br from-slate-900 to-zinc-800/90 rounded-t-3xl rounded-b-3xl -z-10"></div>
      
      {/* Content container without width restriction */}  
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-12 md:mb-16"
        >
          <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold text-white mb-2 sm:mb-4">
            <span className="bg-linear-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">Tools & Teknologi</span>
          </h2>
          <p className="text-zinc-400 text-xs sm:text-sm md:text-base max-w-full sm:max-w-2xl mx-auto">
            Teknologi dan tools yang saya gunakan untuk menciptakan solusi digital yang modern dan efisien
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(category)}
              className={`px-3 py-1 sm:px-4 sm:py-1.5 md:px-5 md:py-2 rounded-2xl font-medium text-xs sm:text-sm md:text-base transition-all duration-300 focus:outline-none focus:ring-0 ${filter === category
                  ? 'bg-linear-to-r from-green-500 to-blue-500 text-white shadow-lg shadow-green-500/25'
                  : 'bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-700 hover:border-zinc-600'
                }`}
            >
              {category === 'all' ? 'Semua' : category}
            </motion.button>
          ))}
        </motion.div>

        {/* Tools Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5 lg:gap-6"
        >
          {filteredTools.map((tool) => (
            <motion.div
              key={tool.id}
              variants={itemVariants}
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group bg-zinc-800/50 rounded-2xl p-3 sm:p-4 md:p-5 lg:p-6 border border-zinc-700 hover:border-zinc-600 transition-all duration-300 cursor-pointer focus:outline-none focus:ring-0"
            >
              <div className="relative mb-2 sm:mb-3">
                <motion.img
                  src={tool.gambar}
                  alt={tool.nama}
                  className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 mx-auto object-contain filter brightness-75 group-hover:brightness-100 transition-all duration-300"
                  whileHover={{ rotate: 5 }}
                />
                <div className="absolute inset-0 bg-linear-to-r from-green-400/20 to-blue-400/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              <h3 className="text-white font-semibold text-center text-sm sm:text-base mb-1 sm:mb-2 group-hover:text-green-400 transition-colors duration-300">
                {tool.nama}
              </h3>

              <p className="text-zinc-500 text-xs sm:text-sm text-center mb-2 sm:mb-3">
                {tool.ket}
              </p>

              {/* Progress Bar */}
              <div className="w-full bg-zinc-700 rounded-full h-1.5">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${(parseInt(tool.dad) / 12)}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 }}
                  className="h-1.5 rounded-full bg-linear-to-r from-green-400 to-blue-400"
                />
              </div>

              {/* Hover Effects */}
              <div className="absolute inset-0 bg-linear-to-br from-green-400/10 to-blue-400/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 sm:mt-15 md:mt-20 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-5 lg:gap-6"
        >
          {[
            { number: '11+', label: 'Tools', color: 'from-green-400 to-blue-400' },
            { number: '6+', label: 'Kategori', color: 'from-blue-400 to-purple-400' },
            { number: '3+', label: 'Tahun Pengalaman', color: 'from-purple-400 to-pink-400' },
            { number: '20+', label: 'Project Selesai', color: 'from-pink-400 to-red-400' }
          ].map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-zinc-800/50 rounded-2xl p-3 sm:p-4 md:p-5 lg:p-6 border border-zinc-700 text-center"
            >
              <h3 className={`text-xl sm:text-2xl md:text-3xl font-bold bg-linear-to-r ${stat.color} bg-clip-text text-transparent mb-1 sm:mb-2`}>
                {stat.number}
              </h3>
              <p className="text-zinc-400 text-xs sm:text-sm md:text-base">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Tools;