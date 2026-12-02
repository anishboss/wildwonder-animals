# ✅ WildWonder — Tasks & Improvement Tracker

Use this file to track completed milestones, active improvements, and upcoming tasks.

---

## 🟢 Completed
- [x] Initialize Next.js 16 + TypeScript + Tailwind CSS + Framer Motion project (`wildwonder-animals`)
- [x] Build Web Audio API synthesized sound engine + Web Speech API narrator (`src/lib/soundEngine.ts`)
- [x] Create 6 Biomes & 28 Animals dataset (`src/data/animals.ts`)
- [x] Build Living Biome Explorer stage with animated scenery (`src/components/BiomeExplorer.tsx`)
- [x] Build 3-in-1 Animal Discovery Card with Compare-to-Me & Feed Me! (`src/components/AnimalModal.tsx`)
- [x] Add Sleepy Safari Bedtime Mode across explorer & modal
- [x] Build Explorer Passport & Printable Junior Explorer Certificate (`src/components/PassportModal.tsx`)
- [x] Build Kid-Safe Parental Gate & Parent Corner (`src/components/ParentalGateModal.tsx`)
- [x] Build Sound Detective Quiz game (`src/components/QuizModal.tsx`)
- [x] Add Surprise Me! random animal discovery button (`src/app/page.tsx`)

---

## 🟡 Next Up (High-Impact Improvements)
- [ ] **Custom Illustrated SVG / Lottie Animal Mascots:** Replace or pair emoji characters with custom SVG/Lottie animations (blinking eyes, wagging tails, flapping wings).
- [x] **Real Animal Audio Clips + Fallback:** Attempts `/audio/<animalId>.mp3` first and falls back to Web Audio API synthesis (`public/audio/README.md`).
- [x] **Search & Filter Bar (Animal Finder):** Quick search by animal name or diet (`Herbivore`, `Carnivore`, `Omnivore`).
- [x] **Daily Quest Banner:** Rotating daily mission with live progress and quick-jump button.
- [x] **PWA Manifest & App Icon:** Added `src/app/manifest.ts` and `public/icon.svg` for home-screen installation.
- [x] **Service Worker Offline Cache:** Added `public/sw.js` and `PwaRegister` for offline caching.
- [x] **Sleepy Safari Bedtime Tour:** Auto-plays calm bedtime stories across the active biome's animals.
- [x] **Interactive Coloring Studio:** Tap-to-paint SVG coloring modal for Lion, Whale, Panda, and Dino.
- [x] **Parent Learning Digest:** Summary of discovered animals, fed animals, and explored biomes in Parent Corner.
- [x] **Explorer Card Maker:** Offline HTML5 Canvas PNG keepsake card creator with custom name and frame themes.

---

## 🔵 Future Enhancements & Polish
- [ ] **AR / Camera Photo Frame:** Let kids take a photo next to a "life-sized" baby elephant, T-Rex, or penguin to share with family.
- [ ] **Multi-Language Narration:** Support Spanish, Hindi, Nepali, French, and Mandarin voiceovers + bilingual animal names.
- [ ] **Print-Ready Activity Pack:** Downloadable/printable coloring pages for each biome unlocked in the Parent Corner.
- [ ] **Accessibility Audit:** Ensure WCAG AA contrast in both Day and Sleepy Safari modes and full keyboard/screen-reader navigation.

---

## 🚀 Mobile Store Launch Checklist (Google Play & App Store)
- [ ] Wrap web app with **Capacitor** for Android & iOS builds.
- [ ] Design 512×512 expressive mascot app icon & 15-second gameplay preview video.
- [ ] Complete **Google Play Families / Teacher Approved** compliance review (verify zero behavioral ads, zero un-gated external links).
- [ ] Set up App Store & Google Play ASO keywords (`animal sounds for kids`, `toddler wildlife explorer`, `dinosaur facts for kids`).
