import { listTools } from '../data';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

const Tools = () => {
  const [filter, setFilter] = useState('all');
  const [currentIndex, setCurrentIndex] = useState(0);

  const categories = ['all', 'Framework', 'Language', 'Code Editor', 'Design App', 'Repository', 'Javascript Runtime'];

  const filteredTools = filter === 'all'
    ? listTools
    : listTools.filter(tool => tool.ket === filter);

  // Auto-play functionality
  useEffect(() => {
    if (filteredTools.length <= 3) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % filteredTools.length);
    }, 5000); // Increased from 3000ms to 5000ms for slower transitions

    return () => clearInterval(interval);
  }, [filteredTools.length]);

  const getVisibleTools = () => {
    const tools = [];
    const total = filteredTools.length;

    for (let i = -1; i <= 1; i++) {
      const index = (currentIndex + i + total) % total;
      tools.push({
        ...filteredTools[index],
        position: i
      });
    }

    return tools;
  };

  const handleDotClick = (index) => {
    setCurrentIndex(index);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <section id="tools" className="relative py-20 rounded-t-3xl rounded-b-3xl">
      {/* Full-width background */}
      <div className="full-width-section absolute inset-0 bg-linear-to-br from-slate-900 to-zinc-800/90 rounded-t-3xl rounded-b-3xl -z-10"></div>
      
      {/* Content container with better spacing */}
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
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
          <p className="text-zinc-400 text-xs sm:text-sm md:text-base">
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

        {/* 3D Tools Carousel */}
        <div className="relative h-96 sm:h-[450px] md:h-[500px] mb-8 sm:mb-12">
          {filteredTools.length > 0 && (
            <div className="relative w-full h-full flex items-center justify-center perspective-1000">
              {/* 3D Carousel Container */}
              <div className="relative w-full h-full flex items-center justify-center">
                <AnimatePresence mode="wait">
                  {getVisibleTools().map((tool) => {
                    const isActive = tool.position === 0;
                    const isLeft = tool.position === -1;
                    const isRight = tool.position === 1;

                    return (
                      <motion.div
                        key={`${tool.id}-${currentIndex}`}
                        initial={{
                          x: isLeft ? -300 : isRight ? 300 : 0,
                          rotateY: isLeft ? 45 : isRight ? -45 : 0,
                          scale: isActive ? 1 : 0.7,
                          opacity: isActive ? 1 : 0.5,
                          z: isActive ? 100 : -50
                        }}
                        animate={{
                          x: isLeft ? -300 : isRight ? 300 : 0,
                          rotateY: isLeft ? 45 : isRight ? -45 : 0,
                          scale: isActive ? 1 : 0.7,
                          opacity: isActive ? 1 : 0.5,
                          z: isActive ? 100 : -50
                        }}
                        exit={{
                          x: tool.position === -1 ? -400 : 400,
                          opacity: 0,
                          scale: 0.5
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 200, // Reduced from 300 for softer animation
                          damping: 40, // Increased from 30 for less bounciness
                          duration: 1.2 // Increased from 0.5 for smoother transitions
                        }}
                        className={`absolute w-64 sm:w-72 md:w-80 ${isActive ? 'z-10' : 'z-0'}`}
                        style={{
                          transformStyle: 'preserve-3d',
                          transform: `
                            translateX(${isLeft ? -300 : isRight ? 300 : 0}px)
                            rotateY(${isLeft ? 45 : isRight ? -45 : 0}deg)
                            scale(${isActive ? 1 : 0.7})
                            translateZ(${isActive ? 100 : -50}px)
                          `
                        }}
                      >
                        <div
                          className={`bg-zinc-800/50 backdrop-blur-md rounded-3xl p-6 sm:p-8 border ${isActive ? 'border-green-500/50 shadow-2xl shadow-green-500/20' : 'border-zinc-700/50'} transition-all duration-300 h-full flex flex-col justify-between`}
                        >
                          <div className="text-center space-y-4">
                            <div className="relative mb-2">
                              <motion.img
                                src={tool.gambar}
                                alt={tool.nama}
                                className={`w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 mx-auto object-contain transition-all duration-500 ${isActive ? 'filter brightness-100' : 'filter brightness-50'}`}
                                whileHover={{ rotate: 360, scale: 1.1 }}
                                transition={{ duration: 0.6, type: "spring" }}
                              />
                              <div className={`absolute inset-0 bg-linear-to-r from-green-400/20 to-blue-400/20 rounded-2xl ${isActive ? 'opacity-20' : 'opacity-0'} transition-opacity duration-500`}></div>
                            </div>

                            <div className="space-y-2">
                              <h3 className={`text-white font-bold text-lg sm:text-xl md:text-2xl transition-all duration-500 ${isActive ? 'text-transparent bg-linear-to-r from-green-400 to-blue-400 bg-clip-text' : ''}`}>
                                {tool.nama}
                              </h3>

                              <p className={`text-xs sm:text-sm transition-colors duration-500 ${isActive ? 'text-zinc-300' : 'text-zinc-500'}`}>
                                {tool.ket}
                              </p>
                            </div>

                            {/* Skill Level and Percentage Display */}
                            <div className="space-y-3">
                              {/* Skill Level Badge */}
                              <div className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium border transition-all duration-500 ${isActive ? 'bg-linear-to-r from-green-500/20 to-blue-500/20 text-green-400 border-green-500/30 shadow-lg shadow-green-500/10' : 'bg-zinc-700/50 text-zinc-400 border-zinc-600'}`}>
                                <svg className="w-3 h-3 mr-1.5" fill="currentColor" viewBox="0 0 20 20">
                                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                                </svg>
                                {tool.dad >= 90 ? 'Expert' : tool.dad >= 80 ? 'Advanced' : tool.dad >= 70 ? 'Intermediate' : 'Beginner'}
                              </div>

                              {/* Progress Bar with percentage inside */}
                              <div className="relative">
                                <div className="w-full bg-zinc-700/50 rounded-full h-4 overflow-hidden backdrop-blur-sm">
                                          <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${tool.dad}%` }}
                                    transition={{
                                      duration: 1.5,
                                      delay: 0.4,
                                      ease: [0.4, 0, 0.2, 1] // Custom cubic-bezier for smoother animation
                                    }}
                                    className={`h-full rounded-full relative overflow-hidden transition-all duration-1000 ${isActive ? 'bg-linear-to-r from-green-400 via-blue-400 to-purple-400 shadow-lg' : 'bg-linear-to-r from-zinc-600 to-zinc-500'}`}
                                  >
                                    {/* Animated shine effect */}
                                    <motion.div
                                      animate={{ x: [-200, 400] }}
                                      transition={{
                                        duration: 4, // Increased from 3 to 4 for slower shine
                                        repeat: Infinity,
                                        repeatDelay: 3, // Increased from 2 to 3 for longer pause
                                        ease: "linear"
                                      }}
                                      className="absolute inset-0 bg-linear-to-r from-transparent via-white/30 to-transparent"
                                    />

                                    {/* Inner glow effect */}
                                    <div className={`absolute inset-0 ${isActive ? 'bg-linear-to-t from-transparent to-white/10' : ''}`} />
                                  </motion.div>
                                </div>

                                {/* Percentage centered in the bar */}
                                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                  <motion.span
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ duration: 0.5, delay: 0.8 }}
                                    className={`text-xs font-bold transition-colors duration-500 ${isActive ? 'text-white drop-shadow-lg' : 'text-zinc-300'}`}
                                  >
                                    {tool.dad}%
                                  </motion.span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>
          )}
        </div>

        {/* Tool Indicators */}
        <div className="flex justify-center gap-2 mb-8 sm:mb-12">
          {filteredTools.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentIndex ? 'w-8 bg-linear-to-r from-green-400 to-blue-400' : 'bg-zinc-600 hover:bg-zinc-500'}`}
              aria-label={`Go to tool ${index + 1}`}
            />
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 sm:mt-15 md:mt-20 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-5 lg:gap-6"
        >
          {[
            { number: '12+', label: 'Tools', color: 'from-green-400 to-blue-400' },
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