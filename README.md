# Anakha R. — Artificial Intelligence & Intelligent Systems Portfolio

A modern, high-craft executive portfolio web application built for **Anakha R.**, an Artificial Intelligence Postgraduate (MSc AI — University 3rd Rank Holder) and Electronics Graduate (BSc Electronics — University 7th Rank Holder). Bridges hardware foundations with applied machine learning, transformer NLP architectures, IoT telemetry, and interactive web engineering.

**Live Portfolio:** [https://ais-pre-5zz2zdwiecyx3h6rm5bwq6-1013468386222.asia-east1.run.app](https://ais-pre-5zz2zdwiecyx3h6rm5bwq6-1013468386222.asia-east1.run.app)

---

## Visual Previews & Feature Demonstrations

### 1. Interactive Architectural Blueprint Hero & AI Mascot
An interactive CAD/Figma-style hero layout with an active inspection chip (`#F8F9FA · surface`), dotted baseline guideline, and an interactive blueprint bounding box (`340 × 52`) with corner resize handles around `intelligent systems`. An animated pixel AI engineering robot mascot sits on the top edge, tinkering with miniature tools and reacting with spark particles when clicked.

![Hero Blueprint & AI Mascot Demo](public/screenshots/hero-blueprint-mascot-demo.gif)

> **Video Walkthrough:** [Watch full Hero Walkthrough Video](public/screenshots/portfolio-hero-walkthrough.mp4)

---

### 2. Chico — Floating Dynamic-Island Guide & 1-Minute Sleep Effect
A floating navigation companion named **Chico** that tracks the viewport section, displays a circular yellow scroll progress ring, and follows the cursor with organic eye movements.

- **1-Minute Idle Sleep Mode**: When no cursor movement, scroll, or keypress occurs for 1 minute (60 seconds), Chico's eyes smoothly close into sleeping slits `( — — )` while animated yellow `z` indicators float gently upward.
- **Cartoon "*Snore* Mimimimimimimi" Audio**: Plays a procedurally synthesized cartoon sleeping sound effect (low fluttering inhale snore + descending `"mi-mi-mi-mi-mi-mi"` vocalized whistle pulses) that cycles softly while asleep, followed by a cheerful wake chime as soon as you move your mouse or scroll.

![Floating Guide Sleep Mode Demo](public/screenshots/floating-guide-sleep-demo.gif)

> **Video Demonstration:** [Watch Guide Sleep & Wake Video Clip](public/screenshots/floating-guide-sleep-demo.mp4)

---

### 3. Accessibility & Comfort Settings Drawer
A dedicated accessibility popover accessible directly from the top navigation bar, allowing visitors to tailor the experience to their sensory preferences:
- **Sound Toggle**: Toggles procedural audio cues (ping, tick, whoosh, bubble chime, cartoon snore).
- **Motion Toggle**: Disables automatic motion for motion-sensitive visitors (`prefers-reduced-motion`).
- **Guide Companion Toggle**: Allows summoning or dismissing the floating island companion with an instant recall switch.
- **Large Pointer**: Enlarges the tactile cursor ring with contextual interaction labels (`TactileCursor.tsx`).

![Accessibility Comfort Settings](public/screenshots/06-comfort-settings-accessibility.png)

---

### 4. "The End" Page Wrap-Up Modal
Triggered either upon reaching the bottom of the page or by clicking **The end** in the footer.
- **Session Duration Timer**: Counts exact minutes and seconds spent reviewing the portfolio.
- **Scrolled Distance in Meters**: Measures actual physical meters scrolled across the page layout.
- **Organic Blink Counter**: Tracks the total number of times the companion eyes blinked during your visit.
- **Cycling Highlights**: 5 editorial snapshot cards with interactive tab progress indicators.
- **Feedback Quick Actions**: One-click responses (*Yes, obvious*, *Not quite*, *Surprise me*).

---

### 5. Minimax Alpha-Beta Connect-4 AI Strategy Game
An embedded strategic gaming arena featuring a 6×7 Connect-4 opponent powered by Minimax search with Alpha-Beta pruning, three selectable difficulty levels (*Casual D2*, *Tactical D4*, *Grandmaster D6*), evaluation telemetry, and synthesized sound effects.

![Minimax Connect-4 AI Arena](public/screenshots/05-minimax-ai-arena.png)

---

### 6. Featured AI, NLP, IoT & Full-Stack Projects
Detailed technical showcase of production and research systems, including **ContextIQ** (Contextual Harm & Risk Detection with BERT/RoBERTa), **QuadBite** (Hyperlocal Campus Logistics Platform with Firebase & Google Maps), and **LoRa Smart Agriculture Telemetry**.

![Featured Projects Showcase](public/screenshots/02-projects-showcase.png)

---

### 7. Live GitHub Heatmap & Telemetry
Real-time integration with the GitHub API displaying commit frequency, active repositories, language distributions, and multi-year contribution heatmaps.

![Live GitHub Contributions Heatmap](public/screenshots/03-github-activity.png)

---

### 8. Verified Google Badges & Technical Credentials
Filterable credential gallery highlighting verified badges from Google (*Generative AI Leader, Apps, Agents*), Infosys Springboard, Coursera, and national state innovation honors (K-DISC Winner).

![Certifications and Google Badges](public/screenshots/04-certifications-badges.png)

---

## Special Features Matrix

| Feature | Description | Highlight / Innovation |
| :--- | :--- | :--- |
| **Blueprint Hero Headline** | Interactive Figma/IDE-style text bounding box with handles | Live pixel AI engineering robot companion tinkering with animated sparks on click. |
| **AI Philosophy Quote Card** | Rotating quote card with authentic thoughts from historical figures | Displays quotes from Dijkstra, Hawking, Einstein, Andrew Ng, Clarke, and Bohr every 15s. |
| **Chico (Dynamic-Island Guide)** | Floating capsule with section label and circular progress ring | Eyes follow cursor with organic blinking and 3 modes: Tour, Ask Chico, and Contact. |
| **1-Min Idle Sleep Effect** | Automatic sleep state after 60s of page inactivity | Chico's eyes smoothly close into sleeping slits `( — — )` with animated floating `z` indicators. |
| **Cartoon Snore Audio** | Procedural Web Audio "*Snore* Mimimimimimimi" effect | Inhale flutter snore followed by rapid descending `"mi-mi-mi-mi-mi-mi"` whistle pulses. |
| **Comfort Settings Drawer** | Comprehensive accessibility panel in header | Independent toggles for Sound, Motion, Chico (guide mascot), and Large Pointer with ARIA compliance. |
| **"The End" Wrap-Up Modal** | Analytics-driven visit summary triggered at page end | Calculates real meters scrolled, session duration, and companion blink count. |
| **Minimax Connect-4 Engine** | In-browser game with Alpha-Beta search & pruning readouts | Center-first move ordering, 3 difficulty depths, and evaluation telemetry. |
| **Speech Recruiter Translator** | Live speech-to-speech translation modal | Recruiter multilingual voice translation for global interviewers. |
| **vCard & Dynamic QR Code** | Instant contact card export (.vcf) and QR generator | One-tap mobile contact saving directly from the browser. |
| **Owner-Only Live CMS** | In-browser editing protected by Firebase Auth | Google Sign-In restricted to verified owner with real-time Cloud Firestore synchronization. |

---

## Technologies Used

- **Frontend Core**: React 19, TypeScript, Vite 8
- **Styling & Theme**: Tailwind CSS v4 (`@tailwindcss/vite`), Lucide React, dual deep dark (`#0B0D10`) and clean light mode
- **Animation Primitives**: Framer Motion (`framer-motion`) with custom spring and deceleration curves
- **Procedural Sound**: Native Web Audio API (`AudioContext`, custom oscillators, LFO flutter, and biquad filter chains)
- **Cloud & Database**: Google Firebase Authentication, Cloud Firestore with audited security rules
- **External APIs**: GitHub REST API (`api.github.com/users/anaakhaa`), GitHub Contributions API

---

## Project Structure

```text
├── public/
│   ├── assets/aistudio/             # CV PDF, certificates, and media assets
│   └── screenshots/                 # UI captures, animated GIFs, and video demos
│       ├── hero-blueprint-mascot-demo.gif
│       ├── floating-guide-sleep-demo.gif
│       ├── portfolio-hero-walkthrough.mp4
│       ├── floating-guide-sleep-demo.mp4
│       ├── 01-hero-overview.png
│       ├── 02-projects-showcase.png
│       ├── 03-github-activity.png
│       ├── 04-certifications-badges.png
│       ├── 05-minimax-ai-arena.png
│       └── 06-comfort-settings-accessibility.png
├── src/
│   ├── components/
│   │   ├── About.tsx                # Interdisciplinary profile (AI + Electronics)
│   │   ├── Achievements.tsx         # Honors, K-DISC state awards & languages
│   │   ├── AILabSection.tsx         # Interactive Minimax AI Arena launcher
│   │   ├── BentoPortfolio.tsx       # Compact Bento-grid overview
│   │   ├── Certifications.tsx       # Filterable credentials & Google Badges
│   │   ├── ComfortSettingsPopover.tsx # Accessibility & comfort controls drawer
│   │   ├── ConnectFourGameModal.tsx # Minimax Alpha-Beta Connect-4 arena
│   │   ├── Contact.tsx              # Direct contact form & vCard trigger
│   │   ├── EditProfileModal.tsx     # Owner-only Firestore profile editor
│   │   ├── Education.tsx            # MSc AI (3rd Rank), BSc Electronics (7th Rank)
│   │   ├── EndorsementsSection.tsx  # Mentor & collaborator feedback cards
│   │   ├── Experience.tsx           # Academic Resource Person & IoT workshops
│   │   ├── FloatingGuideIsland.tsx  # Chico (floating guide) with 1-min sleep effect
│   │   ├── Footer.tsx               # Footer with "The end" button & discreet owner login
│   │   ├── GitHubActivity.tsx       # Live GitHub heatmap & telemetry
│   │   ├── Hero.tsx                 # Blueprint headline with AI mascot & quote card
│   │   ├── LiveTranslatorModal.tsx  # Speech-to-speech recruiter translator
│   │   ├── MarqueeBanner.tsx        # Technical disciplines marquee strip
│   │   ├── motionPrimitives.ts      # Shared Framer Motion transitions & easing
│   │   ├── Navbar.tsx               # Sticky nav with theme, comfort & resume triggers
│   │   ├── OwnerAuthModal.tsx       # Owner Google Sign-In modal
│   │   ├── OwnerInboxModal.tsx      # Owner contact submissions inbox
│   │   ├── ProjectModal.tsx         # Detailed project architecture modal
│   │   ├── Projects.tsx             # Featured projects (ContextIQ, QuadBite, etc.)
│   │   ├── ResumeModal.tsx          # Embedded PDF CV viewer & download
│   │   ├── ScrollProgressBar.tsx    # Viewport scroll position indicator
│   │   ├── ScrollToTopButton.tsx    # Floating back-to-top button
│   │   ├── Skills.tsx               # Technical skills & frameworks breakdown
│   │   ├── StudioCompanion.tsx      # Interactive cursor-tracking companion
│   │   ├── TactileCursor.tsx        # Custom accessible cursor ring with label
│   │   ├── TheEndModal.tsx          # End-of-page wrap-up modal with session stats
│   │   └── VCardQrCard.tsx          # vCard (.vcf) QR code card
│   ├── data/
│   │   └── portfolioData.ts         # Canonical portfolio content & types
│   ├── utils/
│   │   ├── connectFourAI.ts         # Alpha-Beta Minimax search engine
│   │   ├── gameAudio.ts             # Procedural sound for Connect-4
│   │   ├── studioAudio.ts           # Web Audio synthesizer (Snore, Wake, Chimes, Pop)
│   │   └── vcard.ts                 # vCard (.vcf) file generator
│   ├── firebase.ts                  # Firebase client configuration
│   ├── App.tsx                      # Root state, theme, audio & modal coordinator
│   └── main.tsx                     # Application entry point
├── firebase-blueprint.json          # Firestore schema blueprint
├── firestore.rules                  # Firestore security rules
└── vite.config.ts                   # Vite build configuration
```

---

## Local Development & Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm run dev
   ```
   The application runs on `http://localhost:3000`.

3. **Type-check and validate code**
   ```bash
   npm run lint
   ```

4. **Build for production**
   ```bash
   npm run build
   ```
