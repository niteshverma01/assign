# LIAT.AI - The Dubai Mall Sales Deck

A modern, interactive web application showcasing The Dubai Mall’s premium real estate opportunities, retail partnerships, dining experiences, luxury offerings, and venue capabilities. Built with React and Tailwind CSS for a sophisticated, responsive user experience.

## 🎯 Overview

LIAT.AI is an innovative sales and information platform designed to present comprehensive details about The Dubai Mall. The application features an elegant dark-themed interface with smooth animations, interactive sections, and dedicated modules for events, sponsorships, leasing, and venue management.

## ✨ Features

- **Interactive Sections**
  - Property Information & Overview
  - Retail Partnerships & Opportunities
  - Luxury Brand Showcases
  - Dining Experiences
  - Attractions & Entertainment
  - Events & Activations

- **Advanced Modules**
  - Events Module - Event management and scheduling
  - Sponsorship Module - Partnership opportunities
  - Leasing Module - Property leasing information
  - Venue Module - Venue details and capabilities

- **User Experience**
  - Custom animated cursor
  - Responsive navigation sidebar
  - Smooth page transitions with Framer Motion
  - Splash screen with loading states
  - Dark, elegant design theme

- **Technical Excellence**
  - Server-side rendering ready with lazy loading
  - Type-safe development with TypeScript
  - State management with Zustand
  - Optimized performance with code splitting
  - Responsive design for all devices

## 🛠️ Tech Stack

- **Frontend Framework:** React 18
- **Build Tool:** Vite 5
- **Styling:** Tailwind CSS 3
- **Animation:** Framer Motion 11
- **Routing:** React Router DOM 6
- **State Management:** Zustand 4
- **Icons:** Lucide React
- **Media:** React Player
- **Language:** TypeScript
- **CSS Processing:** PostCSS & Autoprefixer

## 📋 Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn package manager

## 🚀 Getting Started

### Installation

1. Clone the repository:
```bash
git clone https://github.com/BroPriyansh/LIAT.AI.git
cd LIAT.AI
```

2. Install dependencies:
```bash
npm install
```

### Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173` (default Vite port).

### Production Build

Build the project for production:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## 📁 Project Structure

```
LIAT.AI/
├── src/
│   ├── components/
│   │   ├── modules/        # Feature modules (Events, Sponsorship, etc.)
│   │   ├── nav/           # Navigation components (SideNav, SectionHub)
│   │   ├── sections/      # Home page sections
│   │   ├── ui/            # UI components (SplashScreen, CustomCursor)
│   │   └── visual/        # Visual/design components
│   ├── hooks/             # Custom React hooks
│   ├── store/             # Zustand state management
│   ├── styles/            # Global styles
│   ├── assets/            # Images, fonts, media
│   ├── App.jsx            # Main application component
│   └── main.jsx           # Entry point
├── public/                # Static assets
├── index.html             # HTML template
├── vite.config.js         # Vite configuration
├── tailwind.config.js     # Tailwind CSS configuration
├── tsconfig.json          # TypeScript configuration
├── postcss.config.js      # PostCSS configuration
└── package.json           # Project dependencies

```

## 🎨 Design Theme

The application uses a sophisticated color scheme:
- **Primary Background:** Obsidian (dark)
- **Primary Text:** Platinum (light)
- **Accent Colors:** Champagne & Gold tones

The design emphasizes elegance and luxury, reflecting the premium nature of The Dubai Mall.

## 📱 Responsive Design

The application is fully responsive and optimized for:
- Desktop (1024px and above)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🔌 State Management

The application uses Zustand for state management. Key stores include:
- `navigationStore` - Manages sidebar and navigation state

## 🎬 Animation & Interactions

- **Framer Motion** - Smooth page transitions and animations
- **Custom Cursor** - Enhanced user interaction feedback
- **Responsive Animations** - Performance-optimized for all devices

## 🚦 Routing

The application includes the following routes:
- `/` - Home page with all main sections
- `/events-module` - Events management module
- `/sponsorship-module` - Sponsorship opportunities module
- `/leasing-module` - Leasing information module
- `/venue-module` - Venue details module

## 📦 Dependencies

### Production Dependencies
- `react` - UI library
- `react-dom` - DOM rendering
- `react-router-dom` - Client-side routing
- `framer-motion` - Animation library
- `zustand` - State management
- `lucide-react` - Icon library
- `react-player` - Video player component

### Development Dependencies
- `vite` - Build tool and dev server
- `tailwindcss` - Utility-first CSS
- `typescript` - Type safety
- `postcss` - CSS transformation
- `autoprefixer` - Vendor prefixes

## 🔧 Configuration

### Tailwind CSS
Customize colors and styles in `tailwind.config.js`

### Vite
Configure build and dev settings in `vite.config.js`

### TypeScript
Adjust type checking in `tsconfig.json`

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

## 🤝 Contributing

To contribute to this project:
1. Create a feature branch (`git checkout -b feature/AmazingFeature`)
2. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
3. Push to the branch (`git push origin feature/AmazingFeature`)
4. Open a Pull Request

## 📄 License

This project is proprietary and confidential.

## 👤 Author

**Priyansh Tyagi**
- GitHub: [@BroPriyansh](https://github.com/BroPriyansh)

## 📞 Support

For support, issues, or inquiries, please contact the project maintainer.

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- [React Router](https://reactrouter.com)
- [Zustand](https://github.com/pmndrs/zustand)

---

**Built by Priyansh Tyagi**

Last Updated: 2026
