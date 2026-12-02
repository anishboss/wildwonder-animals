"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Palette, RotateCcw, Sparkles, X } from "lucide-react";
import { playUISound } from "@/lib/soundEngine";

interface ColoringModalProps {
  open: boolean;
  muted: boolean;
  onClose: () => void;
}

type TemplateId = "lion" | "whale" | "panda" | "dino";

const PALETTE = [
  { name: "Sunshine", hex: "#fbbf24" },
  { name: "Coral", hex: "#fb7185" },
  { name: "Ocean", hex: "#38bdf8" },
  { name: "Jungle", hex: "#4ade80" },
  { name: "Berry", hex: "#c084fc" },
  { name: "Tangerine", hex: "#fb923c" },
  { name: "Chocolate", hex: "#a16207" },
  { name: "Cloud", hex: "#ffffff" },
];

const TEMPLATES: { id: TemplateId; label: string; emoji: string }[] = [
  { id: "lion", label: "Leo Lion", emoji: "🦁" },
  { id: "whale", label: "Bloo Whale", emoji: "🐳" },
  { id: "panda", label: "Pippa Panda", emoji: "🐼" },
  { id: "dino", label: "Bronto Dino", emoji: "🦕" },
];

export function ColoringModal({ open, muted, onClose }: ColoringModalProps) {
  const [template, setTemplate] = useState<TemplateId>("lion");
  const [activeColor, setActiveColor] = useState<string>(PALETTE[0].hex);
  const [fills, setFills] = useState<Record<string, string>>({});

  if (!open) return null;

  const paintPart = (partKey: string) => {
    const key = `${template}-${partKey}`;
    setFills((prev) => ({ ...prev, [key]: activeColor }));
    playUISound("pop", muted);
  };

  const getFill = (partKey: string, fallback = "#f8fafc") => {
    return fills[`${template}-${partKey}`] ?? fallback;
  };

  const handleResetTemplate = () => {
    setFills((prev) => {
      const next = { ...prev };
      Object.keys(next).forEach((k) => {
        if (k.startsWith(`${template}-`)) delete next[k];
      });
      return next;
    });
    playUISound("sparkle", muted);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative w-full max-w-xl rounded-3xl bg-white border-4 border-pink-300 shadow-2xl p-5 sm:p-6 text-slate-800"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 rounded-full bg-slate-100 hover:bg-slate-200 p-2 transition cursor-pointer"
          aria-label="Close coloring studio"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-2.5 mb-4 pr-10">
          <div className="w-11 h-11 rounded-2xl bg-pink-500 text-white flex items-center justify-center shadow">
            <Palette className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-black text-slate-900">
              Coloring Studio
            </h2>
            <p className="text-xs font-bold text-pink-700">
              Pick a color, then tap any part of the animal to paint!
            </p>
          </div>
        </div>

        {/* Animal Template Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-3">
          {TEMPLATES.map((t) => (
            <button
              key={t.id}
              onClick={() => setTemplate(t.id)}
              className={`inline-flex items-center gap-1.5 shrink-0 rounded-2xl px-3.5 py-1.5 text-xs font-black border-2 transition cursor-pointer ${
                template === t.id
                  ? "bg-pink-500 text-white border-pink-500 shadow"
                  : "bg-slate-50 text-slate-700 border-slate-200 hover:border-pink-300"
              }`}
            >
              <span>{t.emoji}</span>
              <span>{t.label}</span>
            </button>
          ))}
        </div>

        {/* Interactive SVG Canvas */}
        <div className="rounded-3xl border-2 border-slate-200 bg-sky-50/40 p-3 flex items-center justify-center">
          <svg
            viewBox="0 0 300 220"
            className="w-full max-w-[340px] h-auto select-none"
          >
            {/* Background Sky */}
            <rect
              x="6"
              y="6"
              width="288"
              height="208"
              rx="24"
              fill={getFill("sky", "#e0f2fe")}
              stroke="#cbd5e1"
              strokeWidth="3"
              onClick={() => paintPart("sky")}
              className="cursor-pointer"
            />

            {template === "lion" && (
              <g>
                {/* Mane */}
                <circle
                  cx="150"
                  cy="112"
                  r="72"
                  fill={getFill("mane")}
                  stroke="#1e293b"
                  strokeWidth="4"
                  onClick={() => paintPart("mane")}
                  className="cursor-pointer"
                />
                {/* Ears */}
                <circle
                  cx="102"
                  cy="62"
                  r="18"
                  fill={getFill("ears")}
                  stroke="#1e293b"
                  strokeWidth="4"
                  onClick={() => paintPart("ears")}
                  className="cursor-pointer"
                />
                <circle
                  cx="198"
                  cy="62"
                  r="18"
                  fill={getFill("ears")}
                  stroke="#1e293b"
                  strokeWidth="4"
                  onClick={() => paintPart("ears")}
                  className="cursor-pointer"
                />
                {/* Face */}
                <circle
                  cx="150"
                  cy="112"
                  r="48"
                  fill={getFill("face")}
                  stroke="#1e293b"
                  strokeWidth="4"
                  onClick={() => paintPart("face")}
                  className="cursor-pointer"
                />
                {/* Eyes */}
                <circle cx="133" cy="102" r="6" fill="#1e293b" />
                <circle cx="167" cy="102" r="6" fill="#1e293b" />
                {/* Nose */}
                <polygon
                  points="142,115 158,115 150,126"
                  fill={getFill("nose", "#fb7185")}
                  stroke="#1e293b"
                  strokeWidth="3"
                  onClick={() => paintPart("nose")}
                  className="cursor-pointer"
                />
                {/* Smile */}
                <path
                  d="M138 130 Q150 140 162 130"
                  fill="none"
                  stroke="#1e293b"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </g>
            )}

            {template === "whale" && (
              <g>
                {/* Water Spout */}
                <path
                  d="M145 55 Q130 25 110 35 M155 55 Q170 25 190 35"
                  fill="none"
                  stroke={getFill("spout", "#38bdf8")}
                  strokeWidth="6"
                  strokeLinecap="round"
                  onClick={() => paintPart("spout")}
                  className="cursor-pointer"
                />
                {/* Tail */}
                <path
                  d="M210 120 Q255 85 260 110 Q245 125 260 145 Q235 155 210 135 Z"
                  fill={getFill("tail")}
                  stroke="#1e293b"
                  strokeWidth="4"
                  onClick={() => paintPart("tail")}
                  className="cursor-pointer"
                />
                {/* Body */}
                <ellipse
                  cx="145"
                  cy="125"
                  rx="75"
                  ry="50"
                  fill={getFill("body")}
                  stroke="#1e293b"
                  strokeWidth="4"
                  onClick={() => paintPart("body")}
                  className="cursor-pointer"
                />
                {/* Belly */}
                <path
                  d="M82 142 Q145 170 208 142 Q145 182 82 142 Z"
                  fill={getFill("belly")}
                  stroke="#1e293b"
                  strokeWidth="3"
                  onClick={() => paintPart("belly")}
                  className="cursor-pointer"
                />
                {/* Eye & Smile */}
                <circle cx="105" cy="116" r="6" fill="#1e293b" />
                <path
                  d="M88 130 Q102 142 118 132"
                  fill="none"
                  stroke="#1e293b"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </g>
            )}

            {template === "panda" && (
              <g>
                {/* Ears */}
                <circle
                  cx="102"
                  cy="62"
                  r="22"
                  fill={getFill("ears", "#334155")}
                  stroke="#1e293b"
                  strokeWidth="4"
                  onClick={() => paintPart("ears")}
                  className="cursor-pointer"
                />
                <circle
                  cx="198"
                  cy="62"
                  r="22"
                  fill={getFill("ears", "#334155")}
                  stroke="#1e293b"
                  strokeWidth="4"
                  onClick={() => paintPart("ears")}
                  className="cursor-pointer"
                />
                {/* Head */}
                <circle
                  cx="150"
                  cy="118"
                  r="60"
                  fill={getFill("head")}
                  stroke="#1e293b"
                  strokeWidth="4"
                  onClick={() => paintPart("head")}
                  className="cursor-pointer"
                />
                {/* Eye Patches */}
                <ellipse
                  cx="126"
                  cy="110"
                  rx="16"
                  ry="20"
                  fill={getFill("patches", "#334155")}
                  stroke="#1e293b"
                  strokeWidth="3"
                  onClick={() => paintPart("patches")}
                  className="cursor-pointer"
                />
                <ellipse
                  cx="174"
                  cy="110"
                  rx="16"
                  ry="20"
                  fill={getFill("patches", "#334155")}
                  stroke="#1e293b"
                  strokeWidth="3"
                  onClick={() => paintPart("patches")}
                  className="cursor-pointer"
                />
                {/* Eyes */}
                <circle cx="126" cy="110" r="5" fill="#ffffff" />
                <circle cx="174" cy="110" r="5" fill="#ffffff" />
                {/* Nose & Smile */}
                <ellipse
                  cx="150"
                  cy="132"
                  rx="10"
                  ry="7"
                  fill={getFill("nose", "#1e293b")}
                  onClick={() => paintPart("nose")}
                  className="cursor-pointer"
                />
                <path
                  d="M138 145 Q150 155 162 145"
                  fill="none"
                  stroke="#1e293b"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </g>
            )}

            {template === "dino" && (
              <g>
                {/* Spots */}
                <circle
                  cx="148"
                  cy="130"
                  r="10"
                  fill={getFill("spots")}
                  stroke="#1e293b"
                  strokeWidth="3"
                  onClick={() => paintPart("spots")}
                  className="cursor-pointer"
                />
                {/* Body + Neck + Tail */}
                <path
                  d="M95 165 Q60 165 45 140 Q70 145 95 130 Q105 95 145 95 Q175 95 182 125 L195 65 Q198 40 222 42 Q242 45 240 65 Q238 80 218 80 L205 145 Q205 170 185 170 L185 190 L165 190 L165 170 L125 170 L125 190 L105 190 L105 170 Z"
                  fill={getFill("body")}
                  stroke="#1e293b"
                  strokeWidth="4"
                  strokeLinejoin="round"
                  onClick={() => paintPart("body")}
                  className="cursor-pointer"
                />
                {/* Belly */}
                <ellipse
                  cx="145"
                  cy="140"
                  rx="24"
                  ry="18"
                  fill={getFill("belly")}
                  stroke="#1e293b"
                  strokeWidth="3"
                  onClick={() => paintPart("belly")}
                  className="cursor-pointer"
                />
                {/* Eye */}
                <circle cx="222" cy="56" r="5" fill="#1e293b" />
              </g>
            )}
          </svg>
        </div>

        {/* Color Palette */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {PALETTE.map((c) => (
              <button
                key={c.hex}
                onClick={() => setActiveColor(c.hex)}
                className={`w-9 h-9 rounded-full border-4 transition cursor-pointer ${
                  activeColor === c.hex
                    ? "border-slate-900 scale-110 shadow-md"
                    : "border-slate-200 hover:scale-105"
                }`}
                style={{ backgroundColor: c.hex }}
                title={c.name}
                aria-label={`Color ${c.name}`}
              />
            ))}
          </div>

          <button
            onClick={handleResetTemplate}
            className="inline-flex items-center gap-1.5 rounded-2xl bg-slate-100 hover:bg-slate-200 px-3.5 py-2 text-xs font-extrabold text-slate-700 transition cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" /> Clear
          </button>
        </div>

        <p className="mt-3 text-center text-[11px] font-bold text-slate-500 flex items-center justify-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-pink-500" /> Tip: Tap the sky
          behind the animal to paint the background too!
        </p>
      </motion.div>
    </div>
  );
}
