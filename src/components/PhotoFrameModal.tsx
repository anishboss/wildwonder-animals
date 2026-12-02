"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Camera, Download, Sparkles, X } from "lucide-react";
import { ANIMALS, Animal } from "@/data/animals";
import { playUISound } from "@/lib/soundEngine";

interface PhotoFrameModalProps {
  open: boolean;
  discoveredIds: string[];
  muted: boolean;
  onClose: () => void;
}

const FRAMES = [
  { id: "sunny", label: "Sunny Gold", bg1: "#fde68a", bg2: "#fb923c", text: "#7c2d12" },
  { id: "ocean", label: "Ocean Wave", bg1: "#bae6fd", bg2: "#38bdf8", text: "#0c4a6e" },
  { id: "jungle", label: "Jungle Leaf", bg1: "#bbf7d0", bg2: "#34d399", text: "#064e3b" },
  { id: "starry", label: "Starry Night", bg1: "#312e81", bg2: "#1e1b4b", text: "#fef08a" },
];

export function PhotoFrameModal({
  open,
  discoveredIds,
  muted,
  onClose,
}: PhotoFrameModalProps) {
  const availableAnimals =
    discoveredIds.length > 0
      ? ANIMALS.filter((a) => discoveredIds.includes(a.id))
      : ANIMALS.slice(0, 4);

  const [selectedId, setSelectedId] = useState<string>(
    availableAnimals[0]?.id ?? ANIMALS[0].id
  );
  const [frameId, setFrameId] = useState<string>(FRAMES[0].id);
  const [kidName, setKidName] = useState("Junior Explorer");

  if (!open) return null;

  const animal: Animal =
    availableAnimals.find((a) => a.id === selectedId) ?? availableAnimals[0];
  const frame = FRAMES.find((f) => f.id === frameId) ?? FRAMES[0];

  const handleDownloadCard = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 800;
    canvas.height = 600;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Gradient background
    const grad = ctx.createLinearGradient(0, 0, 800, 600);
    grad.addColorStop(0, frame.bg1);
    grad.addColorStop(1, frame.bg2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 800, 600);

    // Inner white card border
    ctx.strokeStyle = "rgba(255,255,255,0.85)";
    ctx.lineWidth = 16;
    ctx.strokeRect(24, 24, 752, 552);

    // Title
    ctx.fillStyle = frame.text;
    ctx.font = "bold 36px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("WildWonder Explorer Card", 400, 95);

    // Animal Emoji
    ctx.font = "180px sans-serif";
    ctx.fillText(animal.emoji, 400, 310);

    // Caption
    ctx.font = "bold 38px sans-serif";
    ctx.fillText(`${kidName || "Explorer"} & ${animal.name}!`, 400, 420);

    // Fact / Tagline
    ctx.font = "bold 24px sans-serif";
    ctx.fillText(`"${animal.tagline}"`, 400, 470);

    ctx.font = "20px sans-serif";
    ctx.fillText("Created in WildWonder — Kids Animal Explorer", 400, 535);

    const link = document.createElement("a");
    link.download = `wildwonder-${animal.id}-card.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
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
        className="relative w-full max-w-lg rounded-3xl bg-white border-4 border-amber-300 shadow-2xl p-6 text-slate-800 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 rounded-full bg-slate-100 hover:bg-slate-200 p-2 transition cursor-pointer"
          aria-label="Close keepsake card maker"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-2.5 mb-4 pr-10">
          <div className="w-11 h-11 rounded-2xl bg-amber-500 text-white flex items-center justify-center shadow">
            <Camera className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-black text-slate-900">
              Explorer Card Maker
            </h2>
            <p className="text-xs font-bold text-amber-700">
              Create &amp; save a custom card with your favorite animal!
            </p>
          </div>
        </div>

        {/* Live Card Preview */}
        <div
          className="rounded-3xl p-6 text-center border-4 border-white shadow-lg mb-4"
          style={{
            background: `linear-gradient(135deg, ${frame.bg1}, ${frame.bg2})`,
            color: frame.text,
          }}
        >
          <p className="text-xs font-black uppercase tracking-wider opacity-85">
            WildWonder Explorer Card
          </p>
          <div className="text-7xl my-3 select-none">{animal.emoji}</div>
          <p className="text-lg font-black">
            {kidName || "Explorer"} &amp; {animal.name}!
          </p>
          <p className="text-xs font-bold opacity-85 mt-1">
            &ldquo;{animal.tagline}&rdquo;
          </p>
        </div>

        {/* Controls */}
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-extrabold text-slate-600 mb-1">
              Your Name
            </label>
            <input
              type="text"
              value={kidName}
              onChange={(e) => setKidName(e.target.value)}
              maxLength={24}
              placeholder="Enter your name..."
              className="w-full rounded-xl border-2 border-slate-200 px-3 py-2 text-sm font-bold focus:border-amber-400 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-extrabold text-slate-600 mb-1">
              Pick Animal Friend
            </label>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {availableAnimals.map((a) => (
                <button
                  key={a.id}
                  onClick={() => setSelectedId(a.id)}
                  className={`shrink-0 rounded-2xl px-3 py-1.5 text-xs font-extrabold border-2 transition cursor-pointer ${
                    animal.id === a.id
                      ? "bg-amber-400 border-amber-500 text-slate-900"
                      : "bg-slate-50 border-slate-200 text-slate-700"
                  }`}
                >
                  {a.emoji} {a.name.split(" ")[0]}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-extrabold text-slate-600 mb-1">
              Pick Frame Style
            </label>
            <div className="grid grid-cols-4 gap-2">
              {FRAMES.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setFrameId(f.id)}
                  className={`rounded-xl py-2 text-[11px] font-black border-2 transition cursor-pointer ${
                    frame.id === f.id
                      ? "border-slate-900 scale-[1.03]"
                      : "border-transparent opacity-80 hover:opacity-100"
                  }`}
                  style={{
                    background: `linear-gradient(135deg, ${f.bg1}, ${f.bg2})`,
                    color: f.text,
                  }}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleDownloadCard}
            className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white py-3 text-sm font-black shadow-md transition cursor-pointer"
          >
            <Download className="w-4 h-4" /> Save Keepsake Card (PNG)
          </button>

          <p className="text-center text-[11px] font-bold text-slate-400 flex items-center justify-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" /> 100% offline &amp;
            kid-safe — no camera permissions needed!
          </p>
        </div>
      </motion.div>
    </div>
  );
}
