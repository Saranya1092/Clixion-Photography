# 📸 Clixion Photography

A modern, professional photography portfolio website built with **React 18** and **Vite**. Clixion Photography showcases stunning visual work across multiple genres including Fine Art, Landscape, Portrait, Wedding, and Commercial photography.

## ✨ Features

- **Dynamic Portfolio Gallery** — Filterable gallery with lightbox viewer for immersive photo viewing
- **Project Showcase** — Detailed project pages with before/after comparisons and technical breakdowns
- **Services & Packages** — Service cards, package comparisons, and booking modals
- **Contact System** — Contact form with validation, FAQ section, and location map
- **About Page** — Story, philosophy, timeline, awards, equipment, and testimonials
- **Smooth Animations** — Framer Motion powered transitions and micro-interactions
- **Responsive Design** — Fully responsive across all devices using TailwindCSS
- **SEO Optimized** — React Helmet for meta tag management

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI Framework |
| Vite | Build Tool & Dev Server |
| TailwindCSS | Utility-first Styling |
| Framer Motion | Animations |
| React Router v6 | Routing |
| Redux Toolkit | State Management |
| React Hook Form | Form Handling |
| Axios | HTTP Requests |
| Lucide React | Icons |
| D3.js / Recharts | Data Visualization |

## 📋 Prerequisites

- **Node.js** v14.x or higher
- **npm** or **yarn**

## 🚀 Getting Started

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Saranya1092/Clixion-Photography.git
   cd Clixion-Photography
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.example .env
   # Edit .env with your actual API keys
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Start the development server:**
   ```bash
   npm start
   ```

5. **Build for production:**
   ```bash
   npm run build
   ```

## 📁 Project Structure

```
Clixion-Photography/
├── public/
│   ├── assets/images/Logo/    # Brand logos
│   ├── _redirects              # Netlify redirects
│   ├── manifest.json           # PWA manifest
│   └── robots.txt              # SEO robots
├── src/
│   ├── assets/                 # Static assets
│   ├── components/
│   │   ├── ui/                 # Reusable UI components (Button, Input, Header, etc.)
│   │   ├── AppIcon.jsx
│   │   ├── AppImage.jsx
│   │   ├── ErrorBoundary.jsx
│   │   └── ScrollToTop.jsx
│   ├── pages/
│   │   ├── homepage/           # Landing page with hero gallery & featured work
│   │   ├── portfolio-gallery/  # Filterable portfolio with lightbox
│   │   ├── project-showcase/   # Individual project detail pages
│   │   ├── services/           # Services, packages & booking
│   │   ├── about/              # About the photographer
│   │   ├── contact/            # Contact form & info
│   │   └── NotFound.jsx        # 404 page
│   ├── styles/                 # Global CSS & Tailwind styles
│   ├── utils/                  # Utility functions
│   ├── App.jsx                 # Root component
│   ├── Routes.jsx              # Route definitions
│   └── index.jsx               # Entry point
├── .env.example                # Environment variable template
├── tailwind.config.js          # TailwindCSS configuration
├── vite.config.mjs             # Vite configuration
└── package.json                # Dependencies & scripts
```

## 📷 Photography Categories

- 🎨 **Fine Art** — Creative and conceptual photography
- 🏔️ **Landscape** — Nature and scenic photography
- 👤 **Portrait** — Professional portrait sessions
- 💍 **Wedding** — Wedding ceremony and event coverage
- 🏢 **Commercial** — Business and product photography

> **Note:** Large photography assets are excluded from this repository to comply with GitHub file size limits. Contact the repository owner for access to the full image library.

## 🙏 Acknowledgments

- Built with [Rocket.new](https://rocket.new)
- Powered by React and Vite
- Styled with TailwindCSS

---

Built with ❤️ by Clixion Photography
