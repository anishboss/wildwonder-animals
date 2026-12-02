"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HelpCircle, Sparkles, Trophy, Volume2, X } from "lucide-react";
import { ANIMALS, Animal, BIOMES } from "@/data/animals";
import { playAnimalSound, playUISound, speakText } from "@/lib/soundEngine";

interface QuizModalProps {
  open: boolean;
  muted: boolean;
  onClose: () => void;
  onDiscoverAnimal: (animalId: string) => void;
}

interface QuizRound {
  target: Animal;
  options: Animal[];
}

function createRound(excludeId?: string): QuizRound {
  const pool = ANIMALS.filter((a) => a.id !== excludeId);
  const target = pool[Math.floor(Math.random() * pool.length)];
  const distractors = ANIMALS.filter((a) => a.id !== target.id)
    .sort(() => Math.random() - 0.5)
    .slice(0, 2);
  const options = [target, ...distractors].sort(() => Math.random() - 0.5);
  return { target, options };
}

export function QuizModal({
  open,
  muted,
  onClose,
  onDiscoverAnimal,
}: QuizModalProps) {
  const [round, setRound] = useState<QuizRound>(() => ({
    target: ANIMALS[0],
    options: ANIMALS.slice(0, 3),
  }));
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [status, setStatus] = useState<"idle" | "correct" | "wrong">("idle");
  const [pickedId, setPickedId] = useState<string | null>(null);

  const nextRound = useCallback(() => {
    const next = createRound(round.target.id);
    setRound(next);
    setStatus("idle");
    setPickedId(null);
    playAnimalSound(next.target.soundProfile, muted, next.target.id);
  }, [round.target.id, muted]);

  useEffect(() => {
    if (open) {
      const fresh = createRound();
      setRound(fresh);
      setStatus("idle");
      setPickedId(null);
      playAnimalSound(fresh.target.soundProfile, muted, fresh.target.id);
    }
  }, [open, muted]);

  if (!open) return null;

  const targetBiome = BIOMES.find((b) => b.id === round.target.biomeId);

  const handleGuess = (animal: Animal) => {
    if (status === "correct") return;
    setPickedId(animal.id);

    if (animal.id === round.target.id) {
      setStatus("correct");
      setScore((s) => s + 1);
      setStreak((st) => st + 1);
      onDiscoverAnimal(animal.id);
      playUISound("sparkle", muted);
      speakText(`Yay! That is ${animal.name}!`, { muted });
    } else {
      setStatus("wrong");
      setStreak(0);
      playUISound("oops", muted);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative w-full max-w-lg rounded-3xl bg-white border-4 border-violet-300 shadow-2xl p-6 text-slate-800"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 rounded-full bg-slate-100 hover:bg-slate-200 p-2 transition cursor-pointer"
          aria-label="Close quiz"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center justify-between pr-10 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-11 h-11 rounded-2xl bg-violet-500 text-white flex items-center justify-center shadow">
              <HelpCircle className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900">
                Sound Detective
              </h2>
              <p className="text-xs font-bold text-violet-700">
                Listen &amp; guess who is making the sound!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 rounded-2xl bg-amber-100 px-3 py-1.5 text-xs font-black text-amber-900">
            <Trophy className="w-4 h-4 text-amber-600" />
            <span>{score}</span>
            {streak >= 2 && <span className="ml-1">🔥{streak}</span>}
          </div>
        </div>

        {/* Mystery Sound Box */}
        <div className="rounded-2xl bg-gradient-to-br from-violet-100 to-sky-100 border-2 border-violet-200 p-5 text-center mb-5">
          <p className="text-xs font-extrabold uppercase tracking-wider text-violet-700 mb-2">
            Clue: Lives in {targetBiome?.name} {targetBiome?.emoji}
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            onClick={() =>
              playAnimalSound(
                round.target.soundProfile,
                muted,
                round.target.id
              )
            }
            className="inline-flex items-center gap-2 rounded-2xl bg-violet-600 hover:bg-violet-700 text-white px-5 py-3 text-sm font-black shadow-md cursor-pointer"
          >
            <Volume2 className="w-5 h-5" /> Play Mystery Sound!
          </motion.button>
          <p className="mt-2.5 text-xs font-bold text-slate-600">
            Hint: &ldquo;{round.target.tagline}&rdquo;
          </p>
        </div>

        {/* 3 Choices */}
        <div className="grid grid-cols-3 gap-3">
          {round.options.map((option) => {
            const isPicked = pickedId === option.id;
            const isCorrectPick = status === "correct" && isPicked;
            const isWrongPick = status === "wrong" && isPicked;

            return (
              <motion.button
                key={option.id}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.94 }}
                animate={isWrongPick ? { x: [-6, 6, -6, 6, 0] } : {}}
                onClick={() => handleGuess(option)}
                className={`flex flex-col items-center rounded-2xl p-4 border-2 transition cursor-pointer ${
                  isCorrectPick
                    ? "bg-emerald-100 border-emerald-500 shadow-md"
                    : isWrongPick
                    ? "bg-rose-100 border-rose-400"
                    : "bg-slate-50 border-slate-200 hover:border-violet-300"
                }`}
              >
                <span className="text-5xl mb-2">{option.emoji}</span>
                <span className="text-xs font-extrabold text-slate-800 text-center">
                  {option.name.split(" ")[0]}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Feedback & Next Button */}
        {status === "correct" && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-3 rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-4"
          >
            <div className="flex items-center gap-2 text-emerald-900 font-extrabold text-sm">
              <Sparkles className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>
                Woohoo! It&apos;s {round.target.name}! ({round.target.soundText})
              </span>
            </div>
            <button
              onClick={nextRound}
              className="shrink-0 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 text-xs font-black shadow cursor-pointer"
            >
              Next Animal →
            </button>
          </motion.div>
        )}

        {status === "wrong" && (
          <p className="mt-4 text-center text-xs font-extrabold text-rose-600">
            Almost! Tap &ldquo;Play Mystery Sound!&rdquo; and try another friend.
          </p>
        )}
      </motion.div>
    </div>
  );
}
