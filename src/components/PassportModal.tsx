"use client";

import { motion } from "framer-motion";
import { Award, Lock, Star, X } from "lucide-react";
import { ANIMALS, Animal, BIOMES } from "@/data/animals";

interface PassportModalProps {
  open: boolean;
  discoveredIds: string[];
  fedIds: string[];
  onClose: () => void;
  onSelectAnimal: (animal: Animal) => void;
}

export function PassportModal({
  open,
  discoveredIds,
  fedIds,
  onClose,
  onSelectAnimal,
}: PassportModalProps) {
  if (!open) return null;

  const totalAnimals = ANIMALS.length;
  const discoveredCount = discoveredIds.length;
  const fedCount = fedIds.length;
  const isMasterExplorer = discoveredCount === totalAnimals;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl bg-amber-50 border-4 border-amber-300 shadow-2xl p-6 text-slate-800"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 rounded-full bg-amber-200/70 hover:bg-amber-300 p-2 transition cursor-pointer"
          aria-label="Close passport"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Passport Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-amber-400 text-3xl shadow">
            🛂
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-900">
              Explorer Passport
            </h2>
            <p className="text-sm font-bold text-amber-800">
              Discovered {discoveredCount}/{totalAnimals} Animals • Fed{" "}
              {fedCount}/{totalAnimals}
            </p>
          </div>
        </div>

        {/* Junior Explorer Certificate Banner */}
        {isMasterExplorer ? (
          <div className="mb-5 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 p-4 border-2 border-amber-500 shadow-md flex items-center gap-3">
            <Award className="w-10 h-10 text-amber-900 shrink-0" />
            <div>
              <p className="font-black text-amber-950 text-base">
                🎉 Master Wildlife Explorer Unlocked!
              </p>
              <p className="text-xs font-bold text-amber-900">
                You discovered every single animal across all 4 biomes!
              </p>
            </div>
          </div>
        ) : (
          <div className="mb-5 rounded-2xl bg-white/80 border border-amber-200 p-3 text-xs font-bold text-slate-600">
            Tap hidden animals in each biome to collect their stamps, then feed
            them their favorite snack to earn a Gold Star!
          </div>
        )}

        {/* Biome Sections */}
        <div className="space-y-5">
          {BIOMES.map((biome) => {
            const biomeAnimals = ANIMALS.filter((a) => a.biomeId === biome.id);
            const biomeDone = biomeAnimals.every((a) =>
              discoveredIds.includes(a.id)
            );

            return (
              <div
                key={biome.id}
                className="rounded-2xl bg-white p-4 border-2 border-amber-200/80 shadow-sm"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{biome.emoji}</span>
                    <h3 className="font-black text-slate-800">{biome.name}</h3>
                  </div>
                  {biomeDone && (
                    <span className="rounded-full bg-emerald-100 text-emerald-800 px-3 py-0.5 text-xs font-extrabold">
                      ✓ Biome Complete!
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {biomeAnimals.map((animal) => {
                    const found = discoveredIds.includes(animal.id);
                    const fed = fedIds.includes(animal.id);

                    return (
                      <button
                        key={animal.id}
                        disabled={!found}
                        onClick={() => {
                          onClose();
                          onSelectAnimal(animal);
                        }}
                        className={`relative flex flex-col items-center rounded-2xl p-3 border-2 transition ${
                          found
                            ? `${animal.cardBg} hover:scale-105 cursor-pointer`
                            : "bg-slate-100 border-dashed border-slate-300 opacity-70 cursor-not-allowed"
                        }`}
                      >
                        {fed && (
                          <Star className="w-4 h-4 fill-amber-400 text-amber-500 absolute top-2 right-2" />
                        )}
                        <span
                          className={`text-4xl mb-1 ${
                            found ? "" : "grayscale opacity-30"
                          }`}
                        >
                          {found ? animal.emoji : "❓"}
                        </span>
                        <span className="text-xs font-extrabold text-slate-800 text-center">
                          {found ? animal.name.split(" ")[0] : "Undiscovered"}
                        </span>
                        {!found && (
                          <Lock className="w-3 h-3 text-slate-400 mt-0.5" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
