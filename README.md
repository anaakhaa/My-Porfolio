# Anakha R. — AI & Technology Portfolio

A modern, executive portfolio web application built for **Anakha R.**, an Artificial Intelligence Postgraduate (MSc AI — University 3rd Rank Holder) and Electronics Graduate (BSc Electronics — University 7th Rank Holder), featuring real-time cloud editing, live GitHub telemetry, interactive 3D visuals, and an embedded Minimax AI strategy game.

**Live Portfolio:** [https://ais-pre-5zz2zdwiecyx3h6rm5bwq6-1013468386222.asia-east1.run.app](https://ais-pre-5zz2zdwiecyx3h6rm5bwq6-1013468386222.asia-east1.run.app)

---

## Visual Preview

### Hero & 3D Ambient Canvas
![Hero Overview](public/screenshots/01-hero-overview.png)

### Featured AI, NLP & IoT Projects
![Projects Showcase](public/screenshots/02-projects-showcase.png)

### Live GitHub Contributions Heatmap & Repository Telemetry
![GitHub Activity Heatmap](public/screenshots/03-github-activity.png)

### Minimax Alpha-Beta Connect-4 AI Strategy Arena
![Minimax Connect-4 AI Arena](public/screenshots/05-minimax-ai-arena.png)

### Certifications & Google Badges
![Certifications and Google Badges](public/screenshots/04-certifications-badges.png)

---

## Key Features

- **White & Pastry Green Executive Theme**: Crisp, accessible aesthetic built with custom sage/pastry-green design tokens, staggered scroll choreography, and reduced-motion support (`MotionConfig`).
- **Owner-Only Live In-Browser Editing**: Public visitors see a strictly read-only portfolio. Clicking **Owner Access** in the footer (or visiting `?owner=1`) prompts Google Sign-In and unlocks live editing exclusively for the verified portfolio owner (`anakharejaniremesh227@gmail.com`).
- **Live GitHub Activity & Contributions Heatmap**: Fetches real-time GitHub profile metrics, active repositories, language distribution, recent public events, and multi-year contribution heatmaps (`Last 12 Months`, `2026`, `2025`, `2024`, `2023`).
- **Minimax AI Strategy Arena (Connect-4)**: Interactive 6×7 Connect-4 opponent powered by **Minimax with Alpha-Beta pruning**, center-first move ordering, three difficulty levels (*Casual D2*, *Tactical D4*, *Grandmaster D6*), pruning telemetry, per-column evaluation readouts, full keyboard controls, and procedural Web Audio sound effects.
- **Filterable Credentials & Projects**: Smooth animated filtering across technical skills, featured AI/ML/IoT projects with detail modals, and verified certifications (including dedicated Google Badges).
- **Interactive Resume Viewer**: Built-in modal to preview and download the full CV PDF.

---

## Integrations

| Integration | Purpose | Details |
| :--- | :--- | :--- |
| **Firebase Authentication** | Owner-only access control | Google Sign-In (`signInWithPopup`) restricted to the verified owner email (`email_verified == true`). |
| **Cloud Firestore** | Live portfolio CMS | Real-time `onSnapshot` listener and `setDoc` mutations on `/portfolio/profile`, protected by `firestore.rules` and audited with `@firebase/eslint-plugin-security-rules`. |
| **GitHub REST API** | Live developer telemetry | Fetches public profile, repositories, language breakdown, and recent events from `api.github.com/users/anaakhaa`. |
| **GitHub Contributions API** | Multi-year activity heatmap | Retrieves historical daily contribution grids from `github-contributions-api.jogruber.de`. |
| **EmailJS (`@emailjs/browser`)** | Contact form email delivery | Delivers visitor inquiries directly to the owner's email when configured (`VITE_EMAILJS_*`), with FormSubmit AJAX and Gmail/`mailto:` fallback. |
| **Web Audio API** | Game audio feedback | Zero-asset synthesized sound cues for moves, wins, and AI turns in `src/utils/gameAudio.ts`. |

---

## Technologies Used

- **Core Framework**: React 19, TypeScript, Vite 8
- **Styling & Icons**: Tailwind CSS v4 (`@tailwindcss/vite`), Lucide React
- **Animations**: Framer Motion (`framer-motion` / `motion`) with shared executive easing primitives
- **3D Graphics**: Three.js (`three`) for the lazy-loaded interactive ambient hero canvas (`ThreeBackground.tsx`)
- **Backend / Cloud Services**: Firebase SDK v12 (`firebase/app`, `firebase/auth`, `firebase/firestore`)
- **Security & Tooling**: ESLint, `@firebase/eslint-plugin-security-rules`, TypeScript compiler (`tsc --noEmit`)

---

## Project Structure

```text
├── public/
│   ├── assets/aistudio/          # Personal emblem & resume PDF assets
│   └── screenshots/              # Reference UI screenshots for GitHub & OpenGraph preview
├── src/
│   ├── components/
│   │   ├── About.tsx             # Interdisciplinary AI & Electronics profile
│   │   ├── Achievements.tsx      # Honors, awards, and languages (Malayalam, English, Hindi)
│   │   ├── AILabSection.tsx      # Minimax AI Arena launcher card
│   │   ├── Certifications.tsx    # Filterable credentials & Google Badges
│   │   ├── ConnectFourGameModal.tsx # Minimax + Alpha-Beta Connect-4 UI
│   │   ├── Contact.tsx           # Direct contact info & inquiry form
│   │   ├── EditProfileModal.tsx  # Owner-only Firestore live editor
│   │   ├── Education.tsx         # MSc AI, BSc Electronics, Higher Secondary (IHRD)
│   │   ├── ErrorBoundary.tsx     # Application-level error fallback
│   │   ├── Experience.tsx        # Resource Person & workshop experience
│   │   ├── Footer.tsx            # Site links & discreet Owner Access entry
│   │   ├── GitHubActivity.tsx    # Live GitHub heatmap & repository stats
│   │   ├── Hero.tsx              # Animated hero section & KPI strip
│   │   ├── MarqueeBanner.tsx     # Technical domains marquee
│   │   ├── Navbar.tsx            # Sticky nav with scroll progress & Owner Edit trigger
│   │   ├── OwnerAuthModal.tsx    # Google Sign-In modal for owner verification
│   │   ├── ProjectModal.tsx      # Project architecture & details modal
│   │   ├── Projects.tsx          # Filterable project showcase
│   │   ├── ResumeModal.tsx       # Embedded PDF CV viewer
│   │   ├── Skills.tsx            # Tabbed skills & frameworks matrix
│   │   ├── ThreeBackground.tsx   # Lazy-loaded Three.js ambient background
│   │   └── motionPrimitives.ts   # Shared Framer Motion variants & easing
│   ├── data/
│   │   └── portfolioData.ts      # Canonical portfolio content & TypeScript types
│   ├── utils/
│   │   ├── connectFourAI.ts      # Minimax + Alpha-Beta pruning engine
│   │   └── gameAudio.ts          # Procedural Web Audio synthesizer
│   ├── firebase.ts               # Firebase init, validation, and error helpers
│   ├── App.tsx                   # Auth state, Firestore live sync, and layout
│   └── main.tsx                  # React root wrapped in ErrorBoundary
├── firebase-blueprint.json       # Firestore schema blueprint
├── firestore.rules               # Hardened Firestore security rules
├── eslint.config.js              # Firestore security rules ESLint config
└── vite.config.ts                # Vite configuration & vendor chunk splitting
```

---

## Local Development

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm run dev
   ```
   The app runs on `http://localhost:3000`.

3. **Type-check and build for production**
   ```bash
   npm run lint
   npm run build
   ```

4. **Audit Firestore security rules**
   ```bash
   npx eslint firestore.rules
   ```
