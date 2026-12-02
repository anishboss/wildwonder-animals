"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, Star, X } from "lucide-react";
import { ANIMALS, Animal, BIOMES } from "@/data/animals";

interface SearchModalProps {
  open: boolean;
  discoveredIds: string[];
  fedIds: string[];
  onClose: () => void;
  onSelectAnimal: (animal: Animal) => void;
}

type DietFilter = "all" | "herbivore" | "carnivore" | "omnivore";

const DIET_PILLS: { id: DietFilter; label: string; emoji: string }[] = [
  { id: "all", label: "All", emoji: "🌍" },
  { id: "herbivore", label: "Plant Eaters", emoji: "🌿" },
  { id: "carnivore", label: "Meat Eaters", emoji: "🍖" },
  { id: "omnivore", label: "Eats Both", emoji: "🍽️" },
];

function getDietCategory(animal: Animal): Exclude<DietFilter, "all"> {
  const food = animal.diet.favoriteFood.toLowerCase();
  const emoji = animal.diet.favoriteEmoji;
  const plantKeywords = ["leaf", "leaves", "bamboo", "grass", "hay", "apple", "carrot", "corn", "berry", "berries", "fern", "tree"];
  const isPlant = plantKeywords.some((k) => food.includes(k)) || ["🌿", "🍃", "🎋", "🌾", "🍎", "🥕", "🌽", "🍓", "🫐", "🥬"].includes(emoji);
  const isMeat = ["🍖", "🍗", "🐟", "🍣", "🦐", "🦀", "🦪", "🦑", "🍤", "🪰"].includes(emoji);
  if (isPlant && isMeat) return "omnivore";
  if (isPlant) return "herbivore";
  if (isMeat) return "carnivore";
  return "omnivore";
}

export function SearchModal({
  open,
  discoveredIds,
  fedIds,
  onClose,
  onSelectAnimal,
}: SearchModalProps) {
  const [query, setQuery] = useState("");
  const [dietFilter, setDietFilter] = useState<DietFilter>("all");

  const filteredAnimals = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ANIMALS.filter((animal) => {
      const matchesQuery =
        !q ||
        animal.name.toLowerCase().includes(q) ||
        animal.tagline.toLowerCase().includes(q);
      const matchesDiet =
        dietFilter === "all" || getDietCategory(animal) === dietFilter;
      return matchesQuery && matchesDiet;
    });
  }, [query, dietFilter]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative w-full max-w-2xl max-h-[88vh] flex flex-col rounded-3xl bg-white border-4 border-sky-200 shadow-2xl p-6 text-slate-800"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 rounded-full bg-slate-100 hover:bg-slate-200 p-2 transition cursor-pointer"
          aria-label="Close animal finder"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2.5 mb-4">
          <div className="w-11 h-11 rounded-2xl bg-sky-500 text-white flex items-center justify-center shadow">
            <Search className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-black text-slate-900">Animal Finder</h2>
            <p className="text-xs font-bold text-slate-500">
              Search all {ANIMALS.length} animals or filter by what they eat
            </p>
          </div>
        </div>

        {/* Search Input */}
        <div className="relative mb-3">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search lion, panda, T-Rex, ocean..."
            className="w-full rounded-2xl border-2 border-slate-200 bg-slate-50 pl-10 pr-4 py-2.5 text-sm font-bold focus:border-sky-400 focus:bg-white focus:outline-none"
            autoFocus
          />
        </div>

        {/* Diet Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-4">
          {DIET_PILLS.map((pill) => (
            <button
              key={pill.id}
              onClick={() => setDietFilter(pill.id)}
              className={`inline-flex items-center gap-1.5 rounded-2xl px-3 py-1.5 text-xs font-extrabold transition cursor-pointer ${
                dietFilter === pill.id
                  ? "bg-sky-500 text-white shadow"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              <span>{pill.emoji}</span>
              <span>{pill.label}</span>
            </button>
          ))}
        </div>

        {/* Results Grid */}
        <div className="overflow-y-auto grid grid-cols-2 sm:grid-cols-3 gap-3 pr-1">
          {filteredAnimals.map((animal) => {
            const biome = BIOMES.find((b) => b.id === animal.biomeId);
            const isFound = discoveredIds.includes(animal.id);
            const isFed = fedIds.includes(animal.id);

            return (
              <button
                key={animal.id}
                onClick={() => {
                  onClose();
                  onSelectAnimal(animal);
                }}
                className={`relative flex flex-col items-center rounded-2xl p-3.5 border-2 text-center transition hover:scale-[1.03] cursor-pointer ${
                  isFound
                    ? `${animal.cardBg} border-amber-300`
                    : "bg-slate-50 border-slate-200 hover:border-sky-300"
                }`}
              >
                {isFed && (
                  <Star className="w-4 h-4 fill-amber-400 text-amber-500 absolute top-2 right-2" />
                )}
                <span className="text-4xl mb-1.5">{animal.emoji}</span>
                <span className="text-xs font-black text-slate-900">
                  {animal.name}
                </span>
                <span className="text-[11px] font-bold text-slate-500 mt-0.5">
                  {biome?.emoji} {biome?.name}
                </span>
              </button>
            );
          })}
          {filteredAnimals.length === 0 && (
            <div className="col-span-full py-8 text-center text-sm font-bold text-slate-500">
              No animals matched &ldquo;{query}&rdquo;. Try another word!
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
