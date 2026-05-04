# Kenisha P — Portfolio

> AI/ML Engineer & Computer Vision Researcher  
> Design concept: **Neural Noir** — Deep space meets neural network. Obsidian backgrounds with bioluminescent violet/cyan/rose gradients that pulse like synaptic signals.

---

## ⚡ Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open http://localhost:3000
```

## 🏗️ Build & Deploy

```bash
# Production build
npm run build

# Start production server
npm start
```

## ☁️ Deploy to Vercel (Recommended)

1. Push this repository to GitHub
2. Visit [vercel.com](https://vercel.com) → **New Project** → Import your repo
3. Vercel auto-detects Next.js — click **Deploy**
4. Done. One-click deploy.

### Environment Variables (Optional)

Create a `.env.local` file for EmailJS contact form:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

To set up EmailJS:
1. Sign up at [emailjs.com](https://emailjs.com)
2. Create a service + email template
3. Add your credentials to `.env.local`
4. Uncomment the EmailJS code in `components/sections/Contact.tsx`

---

## 📁 Folder Structure

```
kenisha-portfolio/
├── app/
│   ├── layout.tsx          # Root layout, metadata, SEO
│   ├── page.tsx            # Main page — assembles all sections
│   ├── globals.css         # Design tokens, keyframes, utility classes
│   └── fonts.ts            # Font variable definitions
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      # Morphing sticky nav with mobile overlay
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── Hero.tsx        # 3D neural net + typewriter + stats
│   │   ├── About.tsx       # Bio + philosophy cards + brain visual
│   │   ├── Skills.tsx      # Tab switcher + skill chips + SVG radar
│   │   ├── Projects.tsx    # 3D tilt cards + filter tabs
│   │   ├── Experience.tsx  # GSAP scroll-driven vertical timeline
│   │   ├── Achievements.tsx # Count-up cards + holographic cert cards
│   │   ├── GitHubStats.tsx # Live GitHub API + contribution heatmap
│   │   └── Contact.tsx     # EmailJS form + copy-to-clipboard
│   ├── three/
│   │   └── NeuralNetwork.tsx  # @react-three/fiber 3D neural graph
│   └── shared/
│       ├── CustomCursor.tsx   # Magnetic cursor with hover states
│       ├── LoadingScreen.tsx  # SVG draw + glitch + split-screen exit
│       ├── ScrollProgress.tsx # Thin violet progress bar at top
│       └── MagneticButton.tsx # Spring-physics magnetic CTA button
├── hooks/
│   ├── useMousePosition.ts
│   ├── useScrollProgress.ts
│   └── useGitHubStats.ts    # GitHub REST API with fallback data
├── lib/
│   ├── data.ts              # ALL portfolio content — edit this file
│   └── utils.ts
└── public/
    ├── resume.pdf           # ← Add your resume here
    └── og-image.png         # ← Add your OG image (1200×630)
```

---

## ✏️ Customization

All content lives in `lib/data.ts`. Edit:

- `personalInfo` — name, bio, links, email
- `stats` — projects shipped, repos, hackathons
- `skillsData` — skills per tab with levels
- `projects` — all project cards
- `timelineData` — education + experience entries
- `achievements` — numbered achievement cards
- `certifications` — cert row cards

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Background | `#050508` (obsidian) |
| Surface | `#0d0d14` |
| Primary | `#7c3aed → #06b6d4` |
| Secondary | `#f43f5e` (rose) |
| Text | `#f1f5f9` / `#64748b` |
| Font Display | Syne 800 |
| Font Body | DM Sans |
| Font Mono | JetBrains Mono |

---

## 🔧 Tech Stack

- **Next.js 15** (App Router, RSC)
- **TypeScript** (strict)
- **Tailwind CSS v3** (custom design tokens)
- **Framer Motion v11** (all animations)
- **@react-three/fiber** (3D neural network)
- **GSAP** (scroll-triggered timeline)
- **GitHub REST API** (live stats with fallback)
- **EmailJS** (contact form, plug-in-ready)

---

## 📝 Notes

- The loading screen uses `sessionStorage` — shows only once per session
- GitHub stats gracefully fall back to static data if rate-limited
- All animations respect `prefers-reduced-motion`
- Custom cursor is hidden on mobile automatically
- Fonts loaded via Google Fonts CSS `@import` in `globals.css`
