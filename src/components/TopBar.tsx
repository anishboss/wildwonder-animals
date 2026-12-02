"use client";

import { motion } from "framer-motion";
import { BookOpen, Lock, Moon, Sun, Volume2, VolumeX } from "lucide-react";

interface TopBarProps {
  sleepyMode: boolean;
  onToggleSleepy: () => void;
  muted: boolean;
  onToggleMute: () => void;
  discoveredCount: number;
  totalAnimals: number;
  onOpenPassport: () => void;
  onOpenParents: () => void;
}

export function TopBar({
  sleepyMode,
  onToggleSleepy,
  muted,
  onToggleMute,
  discoveredCount,
  totalAnimals,
  onOpenPassport,
  onOpenParents,
}: TopBarProps) {
  return (
    <header
      className={`sticky top-0 z-30 backdrop-blur-md border-b transition-colors duration-500 ${
        sleepyMode
          ? "bg-slate-900/80 border-indigo-800/60 text-indigo-100"
          : "bg-white/80 border-amber-200/70 text-slate-800"
      }`}
    >
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-2 flex-wrap">
        {/* Brand */}
        <div className="flex items-center gap-2.5">
          <motion.div
            whileHover={{ rotate: [0, -10, 10, 0] }}
            className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 shadow-md flex items-center justify-center text-2xl"
          >
            🐾
          </motion.div>
          <div>
            <h1
              className="text-xl sm:text-2xl font-bold tracking-tight leading-none"
              style={{ fontFamily: "var(--font-fredoka)" }}
            >
              WildWonder
            </h1>
            <p
              className={`text-xs font-semibold ${
                sleepyMode ? "text-indigo-300" : "text-amber-700"
              }`}
            >
              {sleepyMode ? "Sleepy Safari Mode 🌙" : "Tap & Discover!"}
            </p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2">
          {/* Sleepy Safari Toggle */}
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={onToggleSleepy}
            title="Toggle Sleepy Safari Bedtime Mode"
            className={`flex items-center gap-1.5 px-3 py-2 rounded-2xl font-bold text-sm shadow-sm transition-colors cursor-pointer ${
              sleepyMode
                ? "bg-indigo-600 text-amber-200 hover:bg-indigo-500"
                : "bg-indigo-100 text-indigo-800 hover:bg-indigo-200"
            }`}
          >
            {sleepyMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            <span className="hidden sm:inline">
              {sleepyMode ? "Daytime" : "Bedtime"}
            </span>
          </motion.button>

          {/* Explorer Passport */}
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={onOpenPassport}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-2xl font-bold text-sm shadow-sm transition-colors cursor-pointer ${
              sleepyMode
                ? "bg-amber-500/20 text-amber-200 border border-amber-400/40 hover:bg-amber-500/30"
                : "bg-emerald-500 text-white hover:bg-emerald-600"
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>
              Passport {discoveredCount}/{totalAnimals}
            </span>
          </motion.button>

          {/* Mute Toggle */}
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={onToggleMute}
            aria-label={muted ? "Unmute sound" : "Mute sound"}
            className={`p-2.5 rounded-2xl shadow-sm transition-colors cursor-pointer ${
              sleepyMode
                ? "bg-slate-800 text-indigo-200 hover:bg-slate-700"
                : "bg-amber-100 text-amber-900 hover:bg-amber-200"
            }`}
          >
            {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </motion.button>

          {/* Grown-ups Gate */}
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={onOpenParents}
            title="Grown-ups Corner"
            className={`flex items-center gap-1 px-3 py-2 rounded-2xl text-xs font-bold shadow-sm transition-colors cursor-pointer ${
              sleepyMode
                ? "bg-slate-800 text-slate-300 hover:bg-slate-700"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            <Lock className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Parents</span>
          </motion.button>
        </div>
      </div>
    </header>
  );
}
