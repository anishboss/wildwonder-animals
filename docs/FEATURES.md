# 🌟 WildWonder — Implemented Features

This document tracks every feature currently live in **WildWonder**.

---

## 1. Living Biome Explorer (`src/components/BiomeExplorer.tsx`)
- **6 Interactive Biomes** defined in `src/data/animals.ts`:
  1. **Sunny Savanna** (`savanna`) — Lion, Elephant, Giraffe, Cheetah, Zebra
  2. **Deep Ocean** (`ocean`) — Blue Whale, Dolphin, Sea Otter, Octopus, Sea Turtle
  3. **Rainforest** (`rainforest`) — Giant Panda, Toucan, Tree Frog, Sloth, Monkey
  4. **Sparkling Arctic** (`arctic`) — Emperor Penguin, Polar Bear, Arctic Fox, Harp Seal, Narwhal
  5. **Cozy Farm** (`farm`) — Cow, Piglet, Duck, Horse
  6. **Dino Valley** (`dino`) — T-Rex, Long-Neck (Bronto), Woolly Mammoth, Prehistoric Croc
- **28 Total Animals** positioned across animated biome scenes with floating ambient props (clouds, bubbles, leaves, snowflakes, volcanoes, farm scenery).
- **Discovery Indicators:** Undiscovered animals show a bouncing **Tap me!** badge; fed animals show a **Fed!** gold star.

---

## 2. Interactive Animal Discovery Card (`src/components/AnimalModal.tsx`)
- **Tap-to-Pet:** Tapping the animal triggers a bounce animation and floating hearts.
- **Hear Sound:** Attempts to play real `.mp3` clips from `public/audio/<animalId>.mp3` with an instant Web Audio API synthesized fallback (`roar`, `trumpet`, `chirp`, `whale`, `dolphin`, `ribbit`, `splash`, `growl`, `squeak`) and displays a comic speech bubble.
- **Read to Me / Bedtime Story:** Uses `window.speechSynthesis` to read facts aloud for pre-readers, or reads the calm bedtime story when **Sleepy Safari** is enabled.
- **Compare-to-Me Meter:** Visualizes animal size/speed/superpowers against kid-relatable references (e.g., *school buses*, *cars*, *4-story buildings*).
- **Feed Me! Mini-Game:** Kids pick from 3 food options (1 favorite + 2 silly wrong choices). Correct food awards a **Fed!** star on their Explorer Passport; wrong food triggers a playful wiggle.

---

## 3. Sound Detective Quiz (`src/components/QuizModal.tsx`)
- Plays a mystery animal's sound along with a **Biome Clue** and **Tagline Hint**.
- Kids choose from **3 animal cards**.
- Tracks **Score** and **Hot Streak (🔥)**, plays celebratory chimes, and automatically unlocks guessed animals in the Explorer Passport.

---

## 4. Surprise Me! Randomizer (`src/app/page.tsx`)
- One-tap **Surprise Me!** button in the header.
- Prioritizes undiscovered animals (or picks any animal once all 28 are found), switches to its biome, and opens its discovery card.

---

## 5. Sleepy Safari Bedtime Mode (`src/app/page.tsx`, `BiomeExplorer.tsx`, `AnimalModal.tsx`)
- Toggles the entire UI into a calm, warm indigo night palette with twinkling stars.
- Replaces daytime facts with gentle 1–2 sentence **bedtime stories** and slower, softer voice narration.
- **Bedtime Tour:** One-tap button in Sleepy Safari mode that automatically reads through each animal's bedtime story in the current biome.

---

## 6. Explorer Passport & Printable Certificate (`src/components/PassportModal.tsx`)
- Tracks **Discovered (X/28)** and **Fed (X/28)** progress in `localStorage` (`wildwonder_progress_v1`).
- Displays biome-by-biome sticker grids with **Biome Complete!** badges.
- **Junior Explorer Certificate:** Unlocks at **8+ discovered animals**, allows kids to type their name, and includes a **Print** button (`window.print()`).

---

## 7. Kid-Safe Parental Gate & Learning Digest (`src/components/ParentalGateModal.tsx`)
- Protects the **Parent Corner** behind a `7 × 4 = 28` grown-up math check.
- Displays a **Learning Digest** (Animals Discovered, Animals Fed, and Biomes Explored).
- Provides a global **Sound & Voice Narration** mute toggle and a **Reset Explorer Passport** action.

---

## 8. Interactive Coloring Studio (`src/components/ColoringModal.tsx`)
- Tap-to-paint SVG coloring studio with 4 animal templates (**Leo Lion**, **Bloo Whale**, **Pippa Panda**, **Bronto Dino**).
- Includes an 8-color kid-friendly palette, background sky painting, and a **Clear** button.

---

## 9. Explorer Card Maker (`src/components/PhotoFrameModal.tsx`)
- Kids pick any discovered animal, enter their name, choose from 4 colorful frame styles (**Sunny Gold**, **Ocean Wave**, **Jungle Leaf**, **Starry Night**), and save a **PNG Keepsake Card** rendered offline on HTML5 Canvas.
