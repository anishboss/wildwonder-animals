"use client";

import { motion } from "framer-motion";
import { Sparkles, CheckCircle2 } from "lucide-react";
import { Animal, Biome, BiomeId } from "@/data/animals";

interface BiomeExplorerProps {
  biomes: Biome[];
  activeBiome: Biome;
  onSelectBiome: (id: BiomeId) => void;
  animals: Animal[];
  discoveredIds: string[];
  fedIds: string[];
  sleepyMode: boolean;
  onSelectAnimal: (animal: Animal) => void;
}

export function BiomeExplorer({
  biomes,
  activeBiome,
  onSelectBiome,
  animals,
  discoveredIds,
  fedIds,
  sleepyMode,
  onSelectAnimal,
}: BiomeExplorerProps) {
  const biomeAnimals = animals.filter((a) => a.biomeId === activeBiome.id);

  return (
    <div className="max-w-5xl mx-auto px-4 py-5 space-y-5">
      {/* Biome Selector Pills */}
      <div className="flex items-center justify-center gap-2.5 flex-wrap">
        {biomes.map((biome) => {
          const isActive = biome.id === activeBiome.id;
          return (
            <motion.button
              key={biome.id}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => onSelectBiome(biome.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-3xl font-bold text-sm sm:text-base shadow-sm transition-all cursor-pointer ${
                isActive
                  ? `${biome.pillColor} shadow-md ring-4 ring-white/60`
                  : sleepyMode
                  ? "bg-slate-800/80 text-indigo-200 hover:bg-slate-700"
                  : "bg-white/90 text-slate-700 hover:bg-white"
              }`}
              style={{ fontFamily: "var(--font-fredoka)" }}
            >
              <span className="text-xl">{biome.emoji}</span>
              <span>{biome.name}</span>
            </motion.button>
          );
        })}
      </div>

      {/* Living Biome Stage */}
      <motion.div
        key={activeBiome.id + (sleepyMode ? "-night" : "-day")}
        initial={{ opacity: 0.7, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35 }}
        className={`relative w-full min-h-[430px] sm:min-h-[480px] rounded-[2rem] overflow-hidden shadow-xl border-4 transition-colors duration-700 bg-gradient-to-b ${
          sleepyMode
            ? `${activeBiome.nightGradient} border-indigo-700/60`
            : `${activeBiome.dayGradient} border-white/80`
        }`}
      >
        {/* Header Banner inside Biome */}
        <div className="relative z-10 flex items-center justify-between px-5 pt-4">
          <div
            className={`px-4 py-2 rounded-2xl backdrop-blur-md shadow-sm ${
              sleepyMode
                ? "bg-slate-900/60 text-indigo-100"
                : "bg-white/75 text-slate-800"
            }`}
          >
            <h2
              className="text-lg sm:text-xl font-bold"
              style={{ fontFamily: "var(--font-fredoka)" }}
            >
              {activeBiome.emoji} {activeBiome.name}
            </h2>
            <p className="text-xs sm:text-sm opacity-80">
              {sleepyMode
                ? "Tap a sleepy friend for a cozy bedtime story 🌙"
                : activeBiome.subtitle}
            </p>
          </div>

          <div
            className={`hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold backdrop-blur-md ${
              sleepyMode
                ? "bg-indigo-950/70 text-amber-200"
                : "bg-white/75 text-amber-700"
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Tap an animal peeking out!</span>
          </div>
        </div>

        {/* Floating Ambient Scenery */}
        {activeBiome.ambientEmojis.map((emoji, idx) => (
          <motion.div
            key={idx}
            aria-hidden
            className="absolute text-3xl sm:text-4xl pointer-events-none opacity-60"
            style={{
              top: `${14 + idx * 18}%`,
              left: `${10 + ((idx * 27) % 80)}%`,
            }}
            animate={{
              y: [0, -12, 0],
              x: [0, idx % 2 === 0 ? 8 : -8, 0],
            }}
            transition={{
              duration: 4 + idx,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {sleepyMode && idx === 0 ? "🌙" : emoji}
          </motion.div>
        ))}

        {/* Peeking Animals */}
        <div className="relative w-full h-[350px] sm:h-[390px]">
          {biomeAnimals.map((animal, idx) => {
            const isDiscovered = discoveredIds.includes(animal.id);
            const isFed = fedIds.includes(animal.id);

            return (
              <motion.button
                key={animal.id}
                onClick={() => onSelectAnimal(animal)}
                style={{
                  top: animal.hideSpot.top,
                  left: animal.hideSpot.left,
                }}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: idx * 0.08 }}
                whileHover={{ scale: 1.1, y: -6 }}
                whileTap={{ scale: 0.92 }}
                className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer focus:outline-none"
              >
                <div className="relative flex flex-col items-center">
                  {/* Peeking Animal Bubble */}
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{
                      duration: 2.5 + idx * 0.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className={`relative w-24 h-24 sm:w-28 sm:h-28 rounded-full flex items-center justify-center shadow-lg border-4 transition-transform ${
                      sleepyMode
                        ? "bg-slate-800/90 border-indigo-400/60"
                        : "bg-white/95 border-white"
                    }`}
                  >
                    <span className="text-5xl sm:text-6xl drop-shadow-sm">
                      {animal.emoji}
                    </span>

                    {/* Habitat Prop Peeking Badge */}
                    <span className="absolute -bottom-2 -right-1 text-2xl sm:text-3xl drop-shadow">
                      {animal.hideSpot.emoji}
                    </span>

                    {/* Discovered / Fed Indicator */}
                    {isDiscovered && (
                      <span
                        title={isFed ? "Discovered & Fed!" : "Discovered!"}
                        className={`absolute -top-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center shadow-md ${
                          isFed ? "bg-rose-500 text-white" : "bg-emerald-500 text-white"
                        }`}
                      >
                        {isFed ? "❤️" : <CheckCircle2 className="w-4 h-4" />}
                      </span>
                    )}
                  </motion.div>

                  {/* Name Pill */}
                  <span
                    className={`mt-2 px-3 py-1 rounded-full text-xs sm:text-sm font-extrabold shadow-sm whitespace-nowrap ${
                      sleepyMode
                        ? "bg-indigo-950/90 text-indigo-100"
                        : "bg-white/95 text-slate-800"
                    }`}
                    style={{ fontFamily: "var(--font-fredoka)" }}
                  >
                    {animal.name.split(" ")[0]}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
