"use client";

import { useState } from "react";
import { ShieldCheck, Trash2, Volume2, VolumeX, X } from "lucide-react";
import { ANIMALS, BIOMES } from "@/data/animals";

interface ParentalGateModalProps {
  open: boolean;
  muted: boolean;
  discoveredIds: string[];
  fedIds: string[];
  onToggleMute: () => void;
  onResetProgress: () => void;
  onClose: () => void;
}

export function ParentalGateModal({
  open,
  muted,
  discoveredIds,
  fedIds,
  onToggleMute,
  onResetProgress,
  onClose,
}: ParentalGateModalProps) {
  const [answer, setAnswer] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState(false);

  if (!open) return null;

  const handleClose = () => {
    setUnlocked(false);
    setAnswer("");
    setError(false);
    onClose();
  };

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (answer.trim() === "28") {
      setUnlocked(true);
      setError(false);
    } else {
      setError(true);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-md rounded-3xl bg-white border-4 border-slate-200 shadow-2xl p-6 text-slate-800"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 rounded-full bg-slate-100 hover:bg-slate-200 p-2 transition cursor-pointer"
          aria-label="Close parent corner"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2.5 mb-4">
          <ShieldCheck className="w-7 h-7 text-emerald-600" />
          <h2 className="text-xl font-black">Parent Corner</h2>
        </div>

        {!unlocked ? (
          <form onSubmit={handleCheck} className="space-y-4">
            <p className="text-sm font-semibold text-slate-600">
              Grown-ups only! Solve this quick question to open Parent
              Settings:
            </p>
            <div className="rounded-2xl bg-slate-100 p-4 text-center">
              <p className="text-2xl font-black text-slate-900">7 × 4 = ?</p>
            </div>
            <input
              type="number"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Enter answer..."
              className="w-full rounded-xl border-2 border-slate-300 px-4 py-2.5 text-center text-lg font-bold focus:border-sky-500 focus:outline-none"
              autoFocus
            />
            {error && (
              <p className="text-xs font-bold text-rose-600 text-center">
                Not quite! Hint: 7 times 4.
              </p>
            )}
            <button
              type="submit"
              className="w-full rounded-xl bg-slate-900 hover:bg-slate-800 py-3 text-sm font-extrabold text-white transition cursor-pointer"
            >
              Unlock Parent Corner
            </button>
          </form>
        ) : (
          <div className="space-y-4">
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3.5 text-xs font-semibold text-emerald-900">
              <strong>Kid-Safe Design:</strong> WildWonder has zero third-party
              ads, no external tracking, and works offline-first using your
              browser&apos;s built-in audio.
            </div>

            {/* Parent Learning Digest */}
            <div className="rounded-2xl bg-sky-50 border border-sky-200 p-3.5 space-y-2">
              <p className="text-xs font-extrabold uppercase tracking-wide text-sky-800">
                Learning Digest
              </p>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl bg-white p-2 border border-sky-100">
                  <p className="text-lg font-black text-slate-900">
                    {discoveredIds.length}/{ANIMALS.length}
                  </p>
                  <p className="text-[11px] font-bold text-slate-500">
                    Discovered
                  </p>
                </div>
                <div className="rounded-xl bg-white p-2 border border-sky-100">
                  <p className="text-lg font-black text-slate-900">
                    {fedIds.length}/{ANIMALS.length}
                  </p>
                  <p className="text-[11px] font-bold text-slate-500">
                    Animals Fed
                  </p>
                </div>
                <div className="rounded-xl bg-white p-2 border border-sky-100">
                  <p className="text-lg font-black text-slate-900">
                    {
                      BIOMES.filter((b) =>
                        ANIMALS.some(
                          (a) =>
                            a.biomeId === b.id && discoveredIds.includes(a.id)
                        )
                      ).length
                    }
                    /{BIOMES.length}
                  </p>
                  <p className="text-[11px] font-bold text-slate-500">Biomes</p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-2xl border border-slate-200 p-3.5">
              <div>
                <p className="font-bold text-sm">Sound & Voice Narration</p>
                <p className="text-xs text-slate-500">
                  Animal sounds and read-aloud facts
                </p>
              </div>
              <button
                onClick={onToggleMute}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold transition cursor-pointer ${
                  muted
                    ? "bg-rose-100 text-rose-700"
                    : "bg-emerald-100 text-emerald-700"
                }`}
              >
                {muted ? (
                  <>
                    <VolumeX className="w-4 h-4" /> Muted
                  </>
                ) : (
                  <>
                    <Volume2 className="w-4 h-4" /> On
                  </>
                )}
              </button>
            </div>

            <button
              onClick={() => {
                onResetProgress();
                handleClose();
              }}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl border-2 border-rose-200 bg-rose-50 hover:bg-rose-100 py-2.5 text-sm font-extrabold text-rose-700 transition cursor-pointer"
            >
              <Trash2 className="w-4 h-4" /> Reset Explorer Passport
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
