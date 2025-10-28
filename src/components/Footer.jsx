import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    'Quick Links': [
      { name: 'Beranda', href: '#home' },
      { name: 'Tentang', href: '#about' },
      { name: 'Portofolio', href: '#portfolio' },
      { name: 'Kontak', href: '#contact' }
    ],
    'Services': [
      { name: 'Frontend Development', href: '#' },
      { name: 'UI/UX Design', href: '#' },
      { name: 'Website Development', href: '#' },
      { name: 'Mobile App Design', href: '#' }
    ]
  };

  const socialLinks = [
    { name: 'GitHub', icon: '📦', href: '#', color: 'hover:text-gray-400' },
    { name: 'LinkedIn', icon: '💼', href: '#', color: 'hover:text-blue-400' },
    { name: 'Twitter', icon: '🐦', href: '#', color: 'hover:text-sky-400' },
    { name: 'Instagram', icon: '📷', href: '#', color: 'hover:text-pink-400' },
    { name: 'WhatsApp', icon: '💬', href: '#', color: 'hover:text-green-400' }
  ];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId.replace('#', ''));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative border-t border-zinc-800 rounded-t-3xl">
      {/* Full-width background */}
      <div className="full-width-section absolute inset-0 bg-linear-to-t from-slate-900 to-zinc-800/90 rounded-t-3xl -z-10"></div>
      
      {/* Content container with better spacing */}
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-8 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-8 sm:mb-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4 sm:space-y-6"
          >
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-linear-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center text-white font-bold text-sm sm:text-base">
                Y
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white">Yunida Portofolio</h3>
            </div>

            <p className="text-zinc-400 leading-relaxed text-sm">
              Frontend Developer passionate about creating beautiful and functional web experiences.
              Let's build something amazing together.
            </p>

            <div className="flex gap-2 sm:gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  whileHover={{ scale: 1.05, rotate: 3 }}
                  whileTap={{ scale: 0.9 }}
                  className={`w-8 h-8 sm:w-10 sm:h-10 bg-zinc-800 rounded-2xl flex items-center justify-center text-white ${social.color} transition-colors duration-300`}
                  title={social.name}
                >
                  <span className="text-white">
                    {social.name === 'GitHub' && (
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                    )}
                    {social.name === 'LinkedIn' && (
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                      </svg>
                    )}
                    {social.name === 'Twitter' && (
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                      </svg>
                    )}
                    {social.name === 'Instagram' && (
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                      </svg>
                    )}
                    {social.name === 'WhatsApp' && (
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.177-.008-.389.03-.597.03-.213.001-.532.03-.816.41-.285.38-.75.996-.75 2.418 0 1.421 1.053 2.799 1.164 2.947.111.148 1.963 3.016 4.753 4.203.701.298 1.262.465 1.694.605.713.227 1.358.227 1.708.15.35-.074 1.166-.47 1.337-.94.173-.47.173-.867.119-1.264-.053-.397-.23-.77-.33-.918l-.001-.002z"/>
                      </svg>
                    )}
                  </span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="space-y-3 sm:space-y-4"
          >
            <h4 className="text-white font-semibold text-sm sm:text-base">Quick Links</h4>
            <ul className="space-y-1.5 sm:space-y-2">
              <li>
                <motion.a
                  href="#home"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('#home');
                  }}
                  whileHover={{ x: 3 }}
                  className="text-zinc-400 hover:text-white transition-colors duration-300 flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm"
                >
                  <span className="text-[0.6rem] sm:text-xs">→</span>
                  Beranda
                </motion.a>
              </li>
              <li>
                <motion.a
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('#about');
                  }}
                  whileHover={{ x: 3 }}
                  className="text-zinc-400 hover:text-white transition-colors duration-300 flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm"
                >
                  <span className="text-[0.6rem] sm:text-xs">→</span>
                  Tentang
                </motion.a>
              </li>
              <li>
                <motion.a
                  href="#portfolio"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('#portfolio');
                  }}
                  whileHover={{ x: 3 }}
                  className="text-zinc-400 hover:text-white transition-colors duration-300 flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm"
                >
                  <span className="text-[0.6rem] sm:text-xs">→</span>
                  Portofolio
                </motion.a>
              </li>
              <li>
                <motion.a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('#contact');
                  }}
                  whileHover={{ x: 3 }}
                  className="text-zinc-400 hover:text-white transition-colors duration-300 flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm"
                >
                  <span className="text-[0.6rem] sm:text-xs">→</span>
                  Kontak
                </motion.a>
              </li>
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-3 sm:space-y-4"
          >
            <h4 className="text-white font-semibold text-sm sm:text-base">Services</h4>
            <ul className="space-y-1.5 sm:space-y-2">
              <li>
                <motion.a
                  href="#"
                  whileHover={{ x: 3 }}
                  className="text-zinc-400 hover:text-white transition-colors duration-300 flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm"
                >
                  <span className="text-[0.6rem] sm:text-xs">→</span>
                  Frontend Development
                </motion.a>
              </li>
              <li>
                <motion.a
                  href="#"
                  whileHover={{ x: 3 }}
                  className="text-zinc-400 hover:text-white transition-colors duration-300 flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm"
                >
                  <span className="text-[0.6rem] sm:text-xs">→</span>
                  UI/UX Design
                </motion.a>
              </li>
              <li>
                <motion.a
                  href="#"
                  whileHover={{ x: 3 }}
                  className="text-zinc-400 hover:text-white transition-colors duration-300 flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm"
                >
                  <span className="text-[0.6rem] sm:text-xs">→</span>
                  Website Development
                </motion.a>
              </li>
              <li>
                <motion.a
                  href="#"
                  whileHover={{ x: 3 }}
                  className="text-zinc-400 hover:text-white transition-colors duration-300 flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm"
                >
                  <span className="text-[0.6rem] sm:text-xs">→</span>
                  Mobile App Design
                </motion.a>
              </li>
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="space-y-3 sm:space-y-4"
          >
            <h4 className="text-white font-semibold text-sm sm:text-base">Hubungi Kami</h4>
            <div className="space-y-2 sm:space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-500/20 rounded-2xl flex items-center justify-center text-blue-400 text-sm">
                  📧
                </div>
                <div>
                  <p className="text-zinc-400 text-xs">Email</p>
                  <p className="text-white text-sm">hello@yunida.com</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-green-500/20 rounded-2xl flex items-center justify-center text-green-400 text-sm">
                  📱
                </div>
                <div>
                  <p className="text-zinc-400 text-xs">WhatsApp</p>
                  <p className="text-white text-sm">+62 812-3456-789</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-purple-500/20 rounded-2xl flex items-center justify-center text-purple-400 text-sm">
                  📍
                </div>
                <div>
                  <p className="text-zinc-400 text-xs">Lokasi</p>
                  <p className="text-white text-sm">Indonesia</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="bg-linear-to-r from-blue-500/10 to-purple-500/10 rounded-2xl p-4 sm:p-6 border border-zinc-700 mb-6 sm:mb-8"
        >
          <div className="max-w-3xl mx-auto">
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-center text-center sm:text-left">
            <div className="flex-1">
              <h4 className="text-white font-semibold text-base mb-1 sm:mb-2">Stay Updated</h4>
              <p className="text-zinc-400 text-xs sm:text-sm">
                Subscribe to get updates on my latest projects and articles.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 lg:w-80 justify-center sm:justify-start">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-3 py-1.5 sm:px-4 sm:py-2 bg-zinc-800 border border-zinc-700 rounded-2xl text-white placeholder-zinc-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 text-sm"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-1.5 sm:px-6 sm:py-2 bg-linear-to-r from-blue-500 to-purple-500 text-white rounded-2xl font-medium text-sm hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300"
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </div>
        </motion.div>

        {/* Bottom Footer */}
        <div className="pt-6 sm:pt-8 border-t border-zinc-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-zinc-400 text-xs sm:text-sm"
            >
              © {currentYear} Yunida Aulia Khoirun Nisa. All rights reserved.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex flex-wrap justify-center gap-3 sm:gap-4 text-xs sm:text-sm"
            >
              <a href="#" className="text-zinc-400 hover:text-white transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="text-zinc-400 hover:text-white transition-colors duration-300">
                Terms of Service
              </a>
              <a href="#" className="text-zinc-400 hover:text-white transition-colors duration-300">
                Cookie Policy
              </a>
            </motion.div>
          </div>
        </div>

        {/* Back to Top Button */}
        <motion.button
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          whileHover={{ scale: 1.1, rotate: 180 }}
          whileTap={{ scale: 0.9 }}
          className="fixed bottom-8 right-8 w-12 h-12 bg-linear-to-r from-blue-500 to-purple-500 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 z-40"
          title="Back to top"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </motion.button>
      </div>
    </footer>
  );
};

export default Footer;