import { DataImage } from "../data";
import { TypeAnimation } from 'react-type-animation';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const Hero = () => {
  const [textColor, setTextColor] = useState('text-blue-400');

  const colors = ['text-blue-400', 'text-purple-400', 'text-pink-400', 'text-green-400'];

  useEffect(() => {
    const interval = setInterval(() => {
      setTextColor(prev => {
        const currentIndex = colors.indexOf(prev);
        return colors[(currentIndex + 1) % colors.length];
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const buttonVariants = {
    hover: { scale: 1.05, transition: { duration: 0.2 } },
    tap: { scale: 0.95 }
  };

  return (
    <section id="home" className="relative min-h-screen overflow-hidden">
      {/* Full-width background */}
      <div className="full-width-section absolute inset-0 bg-linear-to-br from-slate-900 via-purple-900 to-slate-900 -z-20"></div>

      {/* Content Container */}
      <div className="relative z-10 w-full h-full max-w-7xl mx-auto">
        <div className="w-full px-6 sm:px-8 lg:px-12 py-20 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center min-h-[70vh] lg:min-h-[80vh]">

            {/* Left Content */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={textVariants}
              className="space-y-6 lg:space-y-8"
            >
              {/* Badge */}
              <motion.div
                className="inline-flex items-center gap-3 bg-black/30 backdrop-blur-md border border-white/20 p-4 rounded-2xl w-full"
                whileHover={{ scale: 1.02 }}
              >
                <motion.img
                  src={DataImage.HeroImage}
                  alt="Hero Image"
                  className="w-12 h-12 rounded-2xl border-2 border-white/20 object-cover"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                />
                <p className="text-white font-medium text-sm sm:text-base">
                  <span className={`${textColor} transition-colors duration-300`}>Frontend Developer</span> & UI/UX Enthusiast
                </p>
              </motion.div>

              {/* Main Heading */}
              <motion.h1
                variants={textVariants}
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight"
              >
                <span className="text-white block">Hi, saya </span>
                <span className="bg-linear-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent block mt-1">
                  Yunida Aulia Khoirun Nisa
                </span>
              </motion.h1>

              {/* Subtitle with Animation */}
              <motion.div
                variants={textVariants}
                className="text-sm sm:text-base md:text-lg lg:text-xl text-white/90 leading-relaxed space-y-6"
              >
                <p className="text-justify">
                Setiap baris kode adalah sebuah langkah maju. 
                Saya percaya bahwa membangun produk digital itu adalah perjalanan seru, dari coretan ide hingga menjadi sesuatu yang 'hidup' di layar Anda. Saya selalu haus untuk belajar hal baru dan menciptakan pengalaman yang mulus dan mudah.
                </p>
                <div className="pt-2">
                  <TypeAnimation
                    sequence={[
                      'Mari ciptakan sesuatu yang luar biasa bersama.',
                      2000,
                      'Mari bangun aplikasi modern.',
                      2000,
                      'Mari wujudkan cita cita kita.',
                      2000,
                    ]}
                    speed={50}
                    deletionSpeed={30}
                    repeat={Infinity}
                    className="text-white/80 italic text-xs sm:text-sm md:text-base"
                  />
                </div>
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                variants={textVariants}
                className="flex flex-col sm:flex-row gap-3 sm:gap-4"
              >
                <motion.button
                  variants={buttonVariants}
                  whileHover="hover"
                  whileTap="tap"
                  onClick={() => document.getElementById('portfolio').scrollIntoView({ behavior: 'smooth' })}
                  className="w-full sm:w-auto px-6 sm:px-8 py-3 bg-linear-to-r from-indigo-500 to-pink-500 text-white font-semibold rounded-2xl hover:shadow-lg hover:shadow-indigo-500/25 transition-all duration-300 text-sm sm:text-base"
                >
                  Lihat Portofolio
                </motion.button>
                <motion.a
                  href="https://wa.me/628123456789"
                  target="_blank"
                  rel="noopener noreferrer"
                  variants={buttonVariants}
                  whileHover="hover"
                  whileTap="tap"
                  className="w-full sm:w-auto px-6 sm:px-8 py-3 bg-linear-to-r from-green-500 to-emerald-500 text-white font-semibold rounded-2xl hover:shadow-lg hover:shadow-green-500/25 transition-all duration-300 text-sm sm:text-base inline-flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.149-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                  Hubungi Saya
                </motion.a>
              </motion.div>

              {/* Social Links */}
              <motion.div
                variants={textVariants}
                className="flex gap-3"
              >
                {[
                  {
                    name: 'GitHub',
                    icon: (
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                    ),
                    url: 'https://github.com/yunidaaulia',
                    color: 'from-gray-600 to-gray-800'
                  },
                  {
                    name: 'LinkedIn',
                    icon: (
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                    ),
                    url: 'https://linkedin.com/in/yunida-aulia-ab5b91359',
                    color: 'from-blue-600 to-blue-800'
                  },
                  {
                    name: 'Instagram',
                    icon: (
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.204-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                      </svg>
                    ),
                    url: 'https://instagram.com/yunidaaulia',
                    color: 'from-pink-600 to-purple-700'
                  }
                ].map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    variants={buttonVariants}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-10 h-10 bg-linear-to-r ${social.color} rounded-2xl flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all duration-300`}
                    title={social.name}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </motion.div>
            </motion.div>

            {/* Right Content - Image */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0, transition: { duration: 0.8 } }}
              className="relative flex items-center justify-center lg:justify-end"
            >
              <div className="relative z-10 w-full max-w-md">
                <motion.div
                  className="relative aspect-square w-full"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.img
                    src={DataImage.HeroImage}
                    alt="Yunida Aulia Khoirun Nisa"
                    className="w-full h-full rounded-3xl shadow-2xl object-cover"
                    style={{objectFit: 'cover', objectPosition: 'center'}}
                  />

                  {/* Image overlay gradient */}
                  <div className="absolute inset-0 bg-linear-to-tr from-transparent via-transparent to-white/10 rounded-3xl"></div>
                </motion.div>

                {/* Floating Cards */}
                <motion.div
                  animate={{ y: [-8, 8, -8] }}
                  transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                  className="absolute -top-4 -right-4 bg-linear-to-r from-indigo-500 to-pink-500 text-white px-4 py-2 rounded-2xl shadow-lg backdrop-blur-sm border border-white/20"
                >
                  <p className="text-sm font-semibold">Frontend Dev</p>
                </motion.div>

                <motion.div
                  animate={{ y: [8, -8, 8] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                  className="absolute -bottom-4 -left-4 bg-black/30 text-white px-4 py-2 rounded-2xl shadow-lg border border-white/20 backdrop-blur-sm"
                >
                  <p className="text-sm font-semibold">UI/UX Design</p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-white/60 z-20"
      >
        <div className="w-5 h-9 sm:w-6 sm:h-10 border-2 border-white/40 rounded-full flex justify-center backdrop-blur-sm bg-black/30">
          <div className="w-0.5 h-2 sm:w-1 sm:h-3 bg-linear-to-b from-indigo-400 to-pink-400 rounded-full mt-2 sm:mt-2.5 animate-pulse"></div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;