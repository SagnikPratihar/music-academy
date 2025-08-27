## Music Academy 🎵

Effortless music learning experience built with modern web tech. Clean UX, polished animations, and scalable architecture.

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js) ![React](https://img.shields.io/badge/React-19-149eca?logo=react) ![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript) ![TailwindCSS](https://img.shields.io/badge/Tailwind%20CSS-4-38b2ac?logo=tailwindcss) ![ESLint](https://img.shields.io/badge/ESLint-9-4B32C3?logo=eslint) ![Aceternity UI](https://img.shields.io/badge/Aceternity%20UI-Components-6e59a5)



### Highlights ✨
- **Responsive UI**: 📱 Mobile-first layouts with accessible navigation.
- **Delightful interactions**: ✨ Micro-animations and 3D/hover effects (`components/ui`).
- **Courses data**: 🎓 Powered by `src/data/music_courses.json` with type-safe rendering.
- **Performance-minded**: ⚡ App Router, Turbopack dev/build, optimized assets.
- **Production-ready**: 🧰 Linting, sensible structure, easy Vercel deploy.

### Tech stack 🧱
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **UI**: React 19, Tailwind CSS 4, Aceternity UI components
- **Tooling**: ESLint 9

### 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/SagnikPratihar/music-academy.git
   cd music-academy
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Available scripts
- `npm run dev`: Start the dev server with Turbopack
- `npm run build`: Build the application with Turbopack
- `npm run start`: Start the production server
- `npm run lint`: Run ESLint

### Project structure 🗂️
```text
music-academy\
  ├─ eslint.config.mjs
  ├─ next-env.d.ts
  ├─ next.config.ts
  ├─ package.json
  ├─ postcss.config.mjs
  ├─ public\
  │  ├─ courses\
  │  ├─ file.svg
  │  ├─ globe.svg
  │  ├─ next.svg
  │  ├─ vercel.svg
  │  └─ window.svg
  └─ src\
     ├─ app\
     │  ├─ contact\page.tsx
     │  ├─ courses\page.tsx
     │  ├─ favicon.ico
     │  ├─ globals.css
     │  ├─ layout.tsx
     │  └─ page.tsx
     ├─ components\
     │  ├─ FeaturedCourses.tsx
     │  ├─ Footer.tsx
     │  ├─ HeroSection.tsx
     │  ├─ Instructors.tsx
     │  ├─ Navbar.tsx
     │  ├─ TestimonialCards.tsx
     │  ├─ Webinars.tsx
     │  ├─ WhyChooseUs.tsx
     │  └─ ui\
     │     ├─ 3d-card.tsx
     │     ├─ animated-tooltip.tsx
     │     ├─ background-gradient.tsx
     │     ├─ card-hover-effect.tsx
     │     ├─ infinite-moving-cards.tsx
     │     ├─ meteors.tsx
     │     ├─ moving-border.tsx
     │     ├─ navbar-menu.tsx
     │     ├─ spotlight-new.tsx
     │     ├─ sticky-scroll-reveal.tsx
     │     └─ wavy-background.tsx
     ├─ data\music_courses.json
     └─ lib\utils.ts
```

### Features 📚
- **Home** (`src/app/page.tsx`): 🏠 hero, featured courses, testimonials, why-choose-us, webinars.
- **Courses** (`src/app/courses/page.tsx`): 🎼 course grid sourced from JSON data.
- **Contact** (`src/app/contact/page.tsx`): ✉️ simple contact entry point.
- **Reusable UI kit** (`src/components/ui`): 🧩 cards, tooltips, moving borders, spotlights, sticky reveal, etc. Built with and adapted from Aceternity UI.

### Styling 🎨
- Global styles in `src/app/globals.css`.
- Tailwind utilities across components. See: [Tailwind CSS docs](https://tailwindcss.com/docs)
- Some interactive components are adapted from [Aceternity UI](https://ui.aceternity.com/) and customized for this project.



### Linting 🧹
Run ESLint:
```bash
npm run lint
```



### Contributing 🤝
1. Create a feature branch.
2. Make your changes with clear, readable code.
3. Ensure `npm run lint` passes.
4. Open a PR describing your changes.




### Acknowledgements 🙏
- UI inspirations and component patterns from [Aceternity UI](https://ui.aceternity.com/).


