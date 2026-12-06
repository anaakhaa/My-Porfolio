# Anakha R. — Artificial Intelligence & Intelligent Systems Portfolio

A modern, high-craft executive portfolio web application built for **Anakha R.**, an Artificial Intelligence Postgraduate (MSc AI — University 3rd Rank Holder) and Electronics Graduate (BSc Electronics — University 7th Rank Holder). Bridges hardware foundations with applied machine learning, transformer NLP architectures, IoT telemetry, and interactive web engineering.

**Live Portfolio:** [https://ais-pre-5zz2zdwiecyx3h6rm5bwq6-1013468386222.asia-east1.run.app](https://ais-pre-5zz2zdwiecyx3h6rm5bwq6-1013468386222.asia-east1.run.app)

---

## Visual Preview

### Interactive Blueprint Hero & AI Philosophy Card
- **Architectural Blueprint Headline**: Designer `#F8F9FA · surface` inspector tag, dotted typography guidelines, interactive blueprint bounding box with 8 resize handles around `intelligent systems`, and an animated pixel AI engineering robot mascot on top that sparks when clicked.
- **AI Theory & Philosophy Card**: Minimalist editorial card showcasing authentic quotes by famous thinkers (Dijkstra, Andrew Ng, Stephen Hawking, Albert Einstein, Arthur C. Clarke, Niels Bohr) rotating automatically every 15 seconds.

### Floating Dynamic-Island Guide & 1-Minute Sleep Effect
- **Cursor-Tracking Dynamic Island**: Floating capsule pill displaying the current section, circular scroll progress ring, and responsive eyes that track the cursor.
- **1-Minute Idle Sleep & Wakeup Effect**: When the page is idle for 1 minute without mouse movement, scrolling, or interaction, the guide's eyes smoothly close into sleeping slits `( — — )` with animated floating `z` indicators.
- **Cartoon "*Snore* Mimimimimimimi" Sound Effect**: Procedural synthesized Web Audio sound featuring a low comic inhale snore followed by rapid descending `"mi-mi-mi-mi-mi-mi"` vocalized whistle pulses, transitioning back to open eyes with a cheerful wake chime as soon as user activity resumes.
- **Interactive Multi-Mode Guide**: Quick access to a guided section tour, categorized Q&A topics ("Ask Guide"), email copying, and direct resume access.

### Accessibility & Comfort Controls
- **Accessible Top Navigation**: Quick-access **Accessibility** button in the header opening a dedicated Comfort Settings popover.
- **Customizable Preferences**:
  - **Sound**: Little procedural audio cues (ping, tick, whoosh, bubble chime, cartoon snore).
  - **Motion**: Switch off automatic movement and respect sensitive viewports (`prefers-reduced-motion`).
  - **Guide**: Toggle the floating companion on or off with an instant recall switch.
  - **Large Pointer**: Enhanced high-visibility tactile cursor ring with contextual hover labels.
  - **Screen-Reader Assured**: High-contrast ratios, semantic HTML landmarks, and live aria labels.

### "The End" Page Wrap-Up Modal
- **Smart End-of-Page Detection**: Automatically invites visitors when reaching the bottom of the page or clicking "The end" in the footer.
- **Real-Time Session Telemetry**:
  - Live session duration timer (minutes and seconds).
  - Scrolled distance calculated in real-world meters from page interactions.
  - Total organic companion blink counter.
  - 5 cycling editorial highlights with an interactive progress tab strip.
  - Feedback quick-actions ("Yes, obvious", "Not quite", "Surprise me").

### Interactive AI Lab & Strategic Engineering
- **Minimax AI Strategy Arena (Connect-4)**: 6×7 interactive Connect-4 game powered by Minimax search with Alpha-Beta pruning, center-first move ordering, three difficulty levels (*Casual D2*, *Tactical D4*, *Grandmaster D6*), evaluation telemetry, and per-column readouts.
- **Live Multilingual Speech Translator**: Real-time recruiter speech-to-speech translation modal for global hiring teams.
- **Digital vCard (.vcf) & QR Code**: One-tap downloadable contact card with embedded QR code generator for instant mobile contact saving.

### Owner-Only Live In-Browser Management
- **Google Sign-In Access**: Discretely accessible via the footer (or `?owner=1`), authenticated against Firebase Auth to verify `anakharejaniremesh227@gmail.com`.
- **Cloud Firestore Persistence**: Verified owner can edit personal info, bios, relocation availability, and contact coordinates in real time.

---

## Integrations

| Integration | Purpose | Details |
| :--- | :--- | :--- |
| **Firebase Authentication** | Owner verification | Google Sign-In (`signInWithPopup`) restricted to the verified portfolio owner (`anakharejaniremesh227@gmail.com`). |
| **Cloud Firestore** | Live portfolio data & endorsements | Real-time `onSnapshot` listener and `setDoc` mutations on `/portfolio/profile` and endorsements collection. |
| **Web Audio API** | Zero-asset audio synthesis | Synthesized sound cues in `src/utils/studioAudio.ts` (bubble chimes, pings, pops, whooshes, and cartoon snore mimimi). |
| **GitHub REST API** | Live developer telemetry | Fetches public repositories, language distribution, and profile metrics from `api.github.com/users/anaakhaa`. |
| **GitHub Contributions API** | Multi-year activity heatmap | Visualizes historical daily contributions and commit activity across recent years. |
| **EmailJS & FormSubmit** | Contact messaging | Handles recruiter and visitor inquiries with direct email delivery and client-side validation. |

---

## Technologies Used

- **Core Framework**: React 19, TypeScript, Vite 8
- **Styling & Design Tokens**: Tailwind CSS v4 (`@tailwindcss/vite`), Lucide React
- **Animations**: Framer Motion (`framer-motion`) with spring physics and deceleration curves
- **Audio Synthesis**: Native Web Audio API (`AudioContext`, custom oscillator chains, and biquad filters)
- **Backend & Cloud**: Firebase SDK v12 (`firebase/app`, `firebase/auth`, `firebase/firestore`)
- **Security & Quality**: ESLint, `@firebase/eslint-plugin-security-rules`, TypeScript compiler (`tsc --noEmit`)

---

## Project Structure

```text
├── public/
│   ├── assets/aistudio/             # CV PDF, certificates, and media attachments
│   └── screenshots/                 # UI showcase captures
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
│   │   ├── FloatingGuideIsland.tsx  # Floating guide with 1-min sleep effect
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
│   │   ├── studioAudio.ts           # Web Audio synthesizer (Sleep, Wake, Chimes, Pop)
│   │   └── vcard.ts                 # vCard (.vcf) file generator
│   ├── firebase.ts                  # Firebase client configuration
│   ├── App.tsx                      # Root state, theme, audio & modal coordinator
│   └── main.tsx                     # Application entry point
├── firebase-blueprint.json          # Firestore schema blueprint
├── firestore.rules                  # Firestore security rules
└── vite.config.ts                   # Vite build configuration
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
   The dev server starts on `http://localhost:3000`.

3. **Type-check and validate code**
   ```bash
   npm run lint
   ```

4. **Build for production**
   ```bash
   npm run build
   ```
