# Portfolio Website - Yunida Aulia Khoirun Nisa

A modern, responsive portfolio website built with React and Vite, showcasing the work and skills of a frontend developer passionate about creating beautiful and functional web experiences.

## 🌟 Features

- **Modern Design** - Sleek, professional design with glass morphism effects
- **Fully Responsive** - Optimized for all device sizes (mobile, tablet, desktop)
- **Smooth Animations** - Built with Framer Motion for engaging user interactions
- **3D Carousel** - Interactive 3D carousel for displaying tools and technologies
- **Dark Theme** - Beautiful dark theme with gradient backgrounds
- **Contact Form** - Functional contact form with validation
- **Social Integration** - Links to GitHub, LinkedIn, Instagram, and WhatsApp
- **Performance Optimized** - Fast loading with modern web technologies

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern JavaScript library for building user interfaces
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework for rapid styling
- **Framer Motion** - Production-ready motion library for React
- **React Type Animation** - Animated typing effect for dynamic text

### Development Tools
- **ESLint** - Code linting and formatting
- **React Router** (planned) - Client-side routing
- **Vite PWA Plugin** (planned) - Progressive Web App capabilities

## 📦 Project Structure

```
src/
├── components/
│   ├── Hero.jsx           # Landing section with animated text
│   ├── About.jsx          # About section with personal information
│   ├── Tools.jsx          # 3D carousel displaying tools and technologies
│   ├── Portfolio.jsx      # Portfolio showcase with filter capabilities
│   ├── Contact.jsx        # Contact form and information
│   ├── Navbar.jsx         # Navigation header
│   └── Footer.jsx         # Footer with links and newsletter
├── data.js                # Static data for projects and tools
├── App.jsx                # Main application component
├── main.jsx               # Application entry point
└── index.css              # Global styles and custom CSS
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16.0.0 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yunidaaulia/portfolio-website.git
cd portfolio-website
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 🎨 Customization

### Updating Personal Information

Edit the following files to customize your portfolio:

1. **Personal Data** (`src/data.js`):
   - Update your information and skills
   - Add/remove projects
   - Modify tools and technologies

2. **About Section** (`src/components/About.jsx`):
   - Update your personal description
   - Modify your educational background
   - Add more sections about yourself

3. **Contact Information** (`src/components/Contact.jsx`):
   - Update your contact details
   - Modify social media links
   - Adjust form validation

### Color Scheme

The project uses Tailwind CSS with custom color schemes. Modify the colors in the components:

- Primary gradients: `from-indigo-500 to-pink-500`
- Background colors: `from-slate-900 via-purple-900 to-slate-900`
- Accent colors: `from-blue-500 to-green-500`, etc.

### Adding New Projects

1. Add project images to `public/assets/proyek/`
2. Update the `listProyek` array in `src/data.js`
3. Include project details, technologies used, and links

## 📱 Features Breakdown

### Hero Section
- Animated welcome message
- Typing animation for dynamic text
- Call-to-action buttons
- Social media links
- Professional profile image

### Tools & Technologies
- 3D carousel with auto-rotation
- Technology proficiency bars
- Interactive hover effects
- Smooth transitions

### Portfolio Section
- Project filtering by category
- Modal view for detailed project information
- Hover effects and animations
- Responsive grid layout

### Contact Section
- Functional contact form
- Working hours display
- Social media integration
- Contact information cards

### Footer
- Newsletter subscription
- Quick navigation links
- Social media links
- Company information

## 🔧 Configuration

### Vite Configuration

The `vite.config.js` file contains build and development settings. Key features:

- Path aliases for cleaner imports
- Development server configuration
- Build optimization settings

### Tailwind CSS Configuration

Custom tailwind configuration in `tailwind.config.js`:

- Extended color palette
- Custom animations
- Responsive breakpoints
- Custom spacing utilities

## 📸 Screenshots

<!-- Add screenshots of your portfolio here -->

## 🌐 Deployment

### Netlify
1. Connect your repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Deploy automatically on push

### Vercel
1. Import your repository to Vercel
2. Configure build settings
3. Deploy with zero configuration

### GitHub Pages
1. Update `vite.config.js` with base path
2. Build the project
3. Deploy `dist` folder to `gh-pages` branch

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [React](https://reactjs.org/) - The JavaScript library for building user interfaces
- [Vite](https://vitejs.dev/) - Next Generation Frontend Tooling
- [Tailwind CSS](https://tailwindcss.com/) - A utility-first CSS framework
- [Framer Motion](https://www.framer.com/motion/) - Animation library for React
- [Lucide](https://lucide.dev/) - Beautiful & consistent icon toolkit

## 📞 Contact

- **Portfolio**: [https://your-portfolio-url.com](https://your-portfolio-url.com)
- **Email**: hello@yunida.com
- **LinkedIn**: [linkedin.com/in/yunida-aulia](https://linkedin.com/in/yunida-aulia)
- **GitHub**: [github.com/yunidaaulia](https://github.com/yunidaaulia)

---

Made with ❤️ by [Yunida Aulia Khoirun Nisa](https://github.com/yunidaaulia)
