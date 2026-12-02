"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Moon, Sparkles, Volume2, X } from "lucide-react";
import { Animal } from "@/data/animals";
import { playAnimalSound, playUISound, speakText, stopSpeaking } from "@/lib/soundEngine";

interface AnimalModalProps {
  animal: Animal | null;
  sleepyMode: boolean;
  muted: boolean;
  isFed: boolean;
  onClose: () => void;
  onFeedAnimal: (animalId: string) => void;
}

export function AnimalModal({
  animal,
  sleepyMode,
  muted,
  isFed,
  onClose,
  onFeedAnimal,
}: AnimalModalProps) {
  const [roarCount, setRoarCount] = useState(0);
  const [showSoundBubble, setShowSoundBubble] = useState(false);
  const [feedMessage, setFeedMessage] = useState<string | null>(null);
  const [wrongFoodShake, setWrongFoodShake] = useState<string | null>(null);
  const [showHearts, setShowHearts] = useState(false);

  const foodOptions = useMemo(() => {
    if (!animal) return [];
    const options = [
      {
        name: animal.diet.favoriteFood,
        emoji: animal.diet.favoriteEmoji,
        isFavorite: true,
      },
      ...animal.diet.wrongFoods.map((f) => ({
        name: f.name,
        emoji: f.emoji,
        isFavorite: false,
      })),
    ];
    // Deterministic shuffle based on animal id length so it's varied yet stable per open
    return options.sort((a, b) => a.name.localeCompare(b.name));
  }, [animal]);

  useEffect(() => {
    if (!animal) return;
    setFeedMessage(null);
    setShowSoundBubble(false);
    setShowHearts(false);

    if (sleepyMode) {
      playUISound("lullaby", muted);
      speakText(animal.bedtimeStory, { calm: true, muted });
    } else {
      playAnimalSound(animal.soundProfile, muted, animal.id);
      speakText(`${animal.name}. ${animal.narrationFact}`, { calm: false, muted });
    }

    return () => {
      stopSpeaking();
    };
  }, [animal, sleepyMode, muted]);

  if (!animal) return null;

  const handleTapAnimal = () => {
    setRoarCount((c) => c + 1);
    setShowSoundBubble(true);
    playAnimalSound(animal.soundProfile, muted);
    setTimeout(() => setShowSoundBubble(false), 1400);
  };

  const handleListen = () => {
    if (sleepyMode) {
      speakText(animal.bedtimeStory, { calm: true, muted });
    } else {
      speakText(animal.narrationFact, { calm: false, muted });
    }
  };

  const handleSelectFood = (food: { name: string; emoji: string; isFavorite: boolean }) => {
    if (food.isFavorite) {
      playUISound("success", muted);
      setFeedMessage(animal.diet.happyReaction);
      setShowHearts(true);
      onFeedAnimal(animal.id);
      speakText(animal.diet.happyReaction, { calm: sleepyMode, muted });
      setTimeout(() => setShowHearts(false), 1800);
    } else {
      playUISound("oops", muted);
      setWrongFoodShake(food.name);
      setFeedMessage(`Oops! ${animal.name.split(" ")[0]} doesn't eat ${food.name}!`);
      setTimeout(() => setWrongFoodShake(null), 500);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.88, y: 24, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.88, y: 24, opacity: 0 }}
          transition={{ type: "spring", stiffness: 320, damping: 24 }}
          onClick={(e) => e.stopPropagation()}
          className={`relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-[2rem] p-5 sm:p-7 shadow-2xl border-4 ${
            sleepyMode
              ? "bg-slate-900 border-indigo-500/60 text-indigo-100"
              : `${animal.cardBg} border-white text-slate-800`
          }`}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            aria-label="Close animal card"
            className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center shadow-sm cursor-pointer transition-colors ${
              sleepyMode
                ? "bg-slate-800 text-indigo-200 hover:bg-slate-700"
                : "bg-white text-slate-600 hover:bg-slate-100"
            }`}
          >
            <X className="w-5 h-5" />
          </button>

          {/* Hero Section: Tap to Hear & Bounce */}
          <div className="flex flex-col items-center text-center pt-1">
            <div className="relative">
              <motion.button
                key={roarCount}
                onClick={handleTapAnimal}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.9, rotate: [-6, 6, 0] }}
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                className={`w-32 h-32 sm:w-36 sm:h-36 rounded-full flex items-center justify-center shadow-lg border-4 cursor-pointer ${
                  sleepyMode
                    ? "bg-indigo-950 border-indigo-400/50"
                    : "bg-white border-white"
                }`}
              >
                <span className="text-7xl sm:text-8xl">{animal.emoji}</span>
              </motion.button>

              {/* Speech Bubble on Tap */}
              <AnimatePresence>
                {showSoundBubble && (
                  <motion.div
                    initial={{ scale: 0, y: 10 }}
                    animate={{ scale: 1, y: 0 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-3 -right-8 px-3 py-1.5 rounded-2xl bg-amber-400 text-slate-900 font-extrabold text-sm shadow-md"
                    style={{ fontFamily: "var(--font-fredoka)" }}
                  >
                    {animal.soundText}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Floating Hearts on Feed */}
              <AnimatePresence>
                {showHearts && (
                  <motion.div
                    initial={{ opacity: 1, y: 0 }}
                    animate={{ opacity: 0, y: -50 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.2 }}
                    className="absolute -top-4 left-1/2 -translate-x-1/2 text-3xl pointer-events-none"
                  >
                    💖✨❤️
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <p className="mt-2 text-xs font-bold uppercase tracking-wider opacity-70">
              Tap {animal.name.split(" ")[0]} to hear a sound!
            </p>

            <h2
              className="mt-1 text-2xl sm:text-3xl font-bold"
              style={{ fontFamily: "var(--font-fredoka)" }}
            >
              {animal.name}
            </h2>
            <p
              className={`text-sm font-bold ${
                sleepyMode ? "text-indigo-300" : animal.accentColor
              }`}
            >
              {animal.tagline}
            </p>
          </div>

          {/* Narration / Bedtime Story Box */}
          <div
            className={`mt-5 rounded-3xl p-4 shadow-sm border ${
              sleepyMode
                ? "bg-indigo-950/70 border-indigo-700/60"
                : "bg-white/90 border-white"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wide opacity-75">
                  {sleepyMode ? (
                    <>
                      <Moon className="w-3.5 h-3.5 text-amber-300" />
                      Sleepy Safari Story
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                      Fun Fact
                    </>
                  )}
                </span>
                <p className="text-base sm:text-lg font-semibold leading-snug">
                  {sleepyMode ? animal.bedtimeStory : animal.narrationFact}
                </p>
              </div>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={handleListen}
                aria-label="Listen to narration"
                className={`shrink-0 p-3 rounded-2xl shadow-sm cursor-pointer ${
                  sleepyMode
                    ? "bg-indigo-600 text-white hover:bg-indigo-500"
                    : "bg-amber-400 text-slate-900 hover:bg-amber-300"
                }`}
              >
                <Volume2 className="w-5 h-5" />
              </motion.button>
            </div>
          </div>

          {/* Compare-to-Me Meter */}
          {!sleepyMode && (
            <div className="mt-4 rounded-3xl p-4 bg-white/90 border border-white shadow-sm">
              <div className="flex items-center justify-between text-sm font-bold mb-2">
                <span className="flex items-center gap-1.5">
                  <span className="text-xl">{animal.compareToMe.icon}</span>
                  <span>Compare-to-Me: {animal.compareToMe.title}</span>
                </span>
              </div>
              <div className="w-full h-4 rounded-full bg-slate-200 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${animal.compareToMe.fillPercent}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="h-full rounded-full bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500"
                />
              </div>
              <p className="mt-1.5 text-sm font-extrabold text-orange-600">
                {animal.compareToMe.comparison}
              </p>
            </div>
          )}

          {/* Feed & Care Mini-Game */}
          {!sleepyMode && (
            <div className="mt-4 rounded-3xl p-4 bg-white/90 border border-white shadow-sm">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-sm font-extrabold flex items-center gap-1.5">
                  <Heart
                    className={`w-4 h-4 ${
                      isFed ? "fill-rose-500 text-rose-500" : "text-rose-400"
                    }`}
                  />
                  Feed {animal.name.split(" ")[0]}! Which snack is right?
                </span>
                {isFed && (
                  <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-600">
                    Fed! ❤️
                  </span>
                )}
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                {foodOptions.map((food) => (
                  <motion.button
                    key={food.name}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.92 }}
                    animate={
                      wrongFoodShake === food.name
                        ? { x: [-6, 6, -6, 6, 0] }
                        : {}
                    }
                    onClick={() => handleSelectFood(food)}
                    className="flex flex-col items-center justify-center gap-1 py-3 px-2 rounded-2xl bg-amber-50 hover:bg-amber-100 border-2 border-amber-200/70 cursor-pointer shadow-sm"
                  >
                    <span className="text-3xl sm:text-4xl">{food.emoji}</span>
                    <span className="text-xs font-bold text-slate-700">
                      {food.name}
                    </span>
                  </motion.button>
                ))}
              </div>

              {feedMessage && (
                <motion.p
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-2.5 text-center text-sm font-extrabold text-emerald-700"
                >
                  {feedMessage}
                </motion.p>
              )}
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
