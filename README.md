# 🦁 WildWonder — Kids Animal Explorer

**WildWonder** is an interactive, curiosity-driven animal discovery web & mobile-ready app designed for children ages **3–8**. Instead of static flashcards, kids explore **Living Biomes**, hear synthesized animal sounds and voice narration, compare animal sizes to everyday objects, feed friendly creatures, play the **Sound Detective Quiz**, and wind down with **Sleepy Safari** bedtime stories.

---

## ✨ Key Highlights

- **6 Living Biomes & 28 Animals:** Sunny Savanna, Deep Ocean, Rainforest, Sparkling Arctic, Cozy Farm, and Dino Valley.
- **Zero-Reading-Required Audio:** Built-in Web Audio API sound effects + Web Speech API friendly narration.
- **Playful Learning:** *Compare-to-Me* size/speed meters, *Feed Me!* interactive snack game, *Sound Detective* quiz, and *Surprise Me!* randomizer.
- **Sleepy Safari Mode:** Calming night palette and gentle bedtime animal stories for parent-friendly wind-down time.
- **Explorer Passport & Certificate:** Tracks discovered & fed animals in `localStorage` and unlocks a customizable, printable Junior Explorer Certificate.
- **Kid-Safe & Offline-First:** Zero third-party ads, no external tracking, and a `7 × 4` Parental Gate protecting Parent Settings.

---

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router, TypeScript)
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Audio & Voice:** Web Audio API (`src/lib/soundEngine.ts`) + Browser `speechSynthesis`

---

## 📁 Project Structure

```text
wildwonder-animals/
├── docs/
│   ├── FEATURES.md          # Detailed documentation of implemented features
│   ├── TASKS.md             # Actionable task & improvement tracker
│   └── ROADMAP.md           # Upcoming improvements & top-downloads growth plan
├── src/
│   ├── app/
│   │   ├── globals.css      # Global styles & theme
│   │   ├── layout.tsx       # Root metadata & layout
│   │   └── page.tsx         # Main WildWonder app shell & state
│   ├── components/
│   │   ├── AnimalModal.tsx      # 3-in-1 animal card (sound, facts, Compare-to-Me, Feed Me)
│   │   ├── BiomeExplorer.tsx    # Interactive biome stage & animal spots
│   │   ├── ParentalGateModal.tsx# Grown-ups math gate & settings
│   │   ├── PassportModal.tsx    # Sticker passport & printable certificate
│   │   ├── QuizModal.tsx        # Sound Detective quiz game
│   │   └── TopBar.tsx           # Header navigation component
│   ├── data/
│   │   └── animals.ts       # 6 Biomes & 28 Animals dataset
│   └── lib/
│       └── soundEngine.ts   # Synthesized animal sounds & speech narration
└── README.md
```

---

## 🚀 Getting Started

### Run Locally
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build
```bash
npx next build --webpack
npm run start
```

---

## 📚 Project Tracking Docs

- **[Features Guide](docs/FEATURES.md)** — Full breakdown of all current features and how they work.
- **[Tasks & Backlog](docs/TASKS.md)** — Checklist of completed work, bug fixes, and upcoming improvements.
- **[Product Roadmap](docs/ROADMAP.md)** — Future viral features, ASO strategy, and mobile app store launch plan.
