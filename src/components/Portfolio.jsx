import { listProyek } from '../data';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ['all', 'Website', 'Web App', 'UI/UX'];

  const filteredProjects = selectedCategory === 'all'
    ? listProyek
    : listProyek.filter(project => {
        if (selectedCategory === 'Website') return project.nama.includes('Website');
        if (selectedCategory === 'Web App') return project.nama.includes('Web');
        return true;
      });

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
    <section id="portfolio" className="relative py-20 rounded-t-3xl rounded-b-3xl">
      {/* Full-width background */}
      <div className="full-width-section absolute inset-0 bg-linear-to-br from-slate-900 to-zinc-800/80 rounded-t-3xl rounded-b-3xl -z-10"></div>
      
      {/* Content container with better spacing */}
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            <span className="bg-linear-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Portofolio</span>
          </h2>
          <p className="text-zinc-400 text-lg">
            Beberapa proyek terbaik yang telah saya kerjakan dengan berbagai teknologi dan pendekatan desain
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-2xl font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-linear-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/25'
                  : 'bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-700 hover:border-zinc-600'
              }`}
            >
              {category === 'all' ? 'Semua Proyek' : category}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              onClick={() => setSelectedProject(project)}
              className="group bg-zinc-800/50 rounded-2xl overflow-hidden border border-zinc-700 hover:border-zinc-600 transition-all duration-300 cursor-pointer"
            >
              {/* Project Image */}
              <div className="relative overflow-hidden h-48">
                <motion.img
                  src={project.gambar}
                  alt={project.nama}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-linear-to-t from-zinc-900 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                {/* Overlay Actions */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="bg-linear-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-2xl font-medium shadow-lg"
                  >
                    Lihat Detail
                  </motion.button>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors duration-300">
                  {project.nama}
                </h3>

                <p className="text-zinc-400 text-sm mb-4 line-clamp-2">
                  {project.desk}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tools.map((tool, toolIndex) => (
                    <motion.span
                      key={toolIndex}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: toolIndex * 0.05 }}
                      className="px-3 py-1 bg-zinc-700 text-zinc-300 text-xs rounded-2xl border border-zinc-600"
                    >
                      {tool}
                    </motion.span>
                  ))}
                </div>

                {/* Project Actions */}
                <div className="flex gap-3">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 bg-linear-to-r from-purple-500 to-pink-500 text-white py-2 rounded-2xl font-medium text-sm"
                  >
                    Live Demo
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 bg-zinc-700 text-white py-2 rounded-2xl font-medium text-sm border border-zinc-600 hover:bg-zinc-600"
                  >
                    Source Code
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Project Modal */}
        <AnimatePresence>
          {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-zinc-800 rounded-2xl w-full max-h-[90vh] overflow-y-auto border border-zinc-700"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <img
                  src={selectedProject.gambar}
                  alt={selectedProject.nama}
                  className="w-full h-64 object-cover rounded-t-xl"
                />
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 bg-black/50 text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-black/70 transition-colors"
                >
                  ×
                </button>
              </div>

              <div className="p-8">
                <h3 className="text-3xl font-bold text-white mb-4">
                  {selectedProject.nama}
                </h3>

                <p className="text-zinc-300 mb-6 leading-relaxed">
                  {selectedProject.desk}
                </p>

                <div className="mb-6">
                  <h4 className="text-white font-semibold mb-3">Teknologi yang Digunakan:</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tools.map((tool, index) => (
                      <span
                        key={index}
                        className="px-4 py-2 bg-linear-to-r from-purple-500/20 to-pink-500/20 text-purple-300 rounded-2xl border border-purple-500/30"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 bg-linear-to-r from-purple-500 to-pink-500 text-white py-3 rounded-2xl font-semibold"
                  >
                    Lihat Live Demo
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 bg-zinc-700 text-white py-3 rounded-2xl font-semibold border border-zinc-600 hover:bg-zinc-600"
                  >
                    View Source Code
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
        </AnimatePresence>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="bg-linear-to-r from-purple-500/20 to-pink-500/20 rounded-2xl p-8 border border-purple-500/30">
            <h3 className="text-2xl font-bold text-white mb-4">
              Tertarik dengan proyek-proyek saya?
            </h3>
            <p className="text-zinc-300 mb-6">
              Mari diskusikan bagaimana saya bisa membantu mewujudkan ide Anda menjadi kenyataan
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              className="bg-linear-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-2xl font-semibold shadow-lg shadow-purple-500/25"
            >
              Hubungi Saya
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;