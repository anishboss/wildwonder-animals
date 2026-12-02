"use client";

import { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  Camera,
  Compass,
  Dices,
  HelpCircle,
  Moon,
  Palette,
  Search,
  ShieldCheck,
  Sparkles,
  Sun,
  Trophy,
  Volume2,
  VolumeX,
} from "lucide-react";
import { ANIMALS, Animal, BIOMES, BiomeId } from "@/data/animals";
import { BiomeExplorer } from "@/components/BiomeExplorer";
import { AnimalModal } from "@/components/AnimalModal";
import { PassportModal } from "@/components/PassportModal";
import { ParentalGateModal } from "@/components/ParentalGateModal";
import { QuizModal } from "@/components/QuizModal";
import { SearchModal } from "@/components/SearchModal";
import { ColoringModal } from "@/components/ColoringModal";
import { PhotoFrameModal } from "@/components/PhotoFrameModal";
import { speakText, stopSpeaking } from "@/lib/soundEngine";

const STORAGE_KEY = "wildwonder_progress_v1";

export default function HomePage() {
  const [activeBiomeId, setActiveBiomeId] = useState<BiomeId>("savanna");
  const [selectedAnimal, setSelectedAnimal] = useState<Animal | null>(null);
  const [discoveredIds, setDiscoveredIds] = useState<string[]>([]);
  const [fedIds, setFedIds] = useState<string[]>([]);
  const [sleepyMode, setSleepyMode] = useState(false);
  const [muted, setMuted] = useState(false);
  const [passportOpen, setPassportOpen] = useState(false);
  const [parentGateOpen, setParentGateOpen] = useState(false);
  const [quizOpen, setQuizOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [coloringOpen, setColoringOpen] = useState(false);
  const [cardOpen, setCardOpen] = useState(false);
  const [questBiomeIdx, setQuestBiomeIdx] = useState(0);
  const [tourPlaying, setTourPlaying] = useState(false);
  const [tourIndex, setTourIndex] = useState(0);

  useEffect(() => {
    setQuestBiomeIdx(new Date().getDate() % BIOMES.length);
  }, []);

  // Load saved Explorer Passport progress
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as {
          discoveredIds?: string[];
          fedIds?: string[];
        };
        if (Array.isArray(parsed.discoveredIds)) {
          setDiscoveredIds(parsed.discoveredIds);
        }
        if (Array.isArray(parsed.fedIds)) {
          setFedIds(parsed.fedIds);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  // Persist progress
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ discoveredIds, fedIds })
      );
    } catch {
      // Ignore storage errors
    }
  }, [discoveredIds, fedIds]);

  const activeBiome =
    BIOMES.find((b) => b.id === activeBiomeId) ?? BIOMES[0];
  const biomeAnimals = useMemo(
    () => ANIMALS.filter((a) => a.biomeId === activeBiome.id),
    [activeBiome.id]
  );

  // Stop bedtime tour if Sleepy Safari is turned off
  useEffect(() => {
    if (!sleepyMode && tourPlaying) {
      setTourPlaying(false);
      stopSpeaking();
    }
  }, [sleepyMode, tourPlaying]);

  // Auto-advance Sleepy Safari Bedtime Story Tour
  useEffect(() => {
    if (!tourPlaying || !sleepyMode) return;
    const current = biomeAnimals[tourIndex % biomeAnimals.length];
    if (!current) return;

    speakText(`${current.name}. ${current.bedtimeStory}`, {
      calm: true,
      muted,
    });

    const timer = setTimeout(() => {
      if (tourIndex + 1 >= biomeAnimals.length) {
        setTourPlaying(false);
        setTourIndex(0);
      } else {
        setTourIndex((i) => i + 1);
      }
    }, 9500);

    return () => {
      clearTimeout(timer);
    };
  }, [tourPlaying, tourIndex, sleepyMode, muted, biomeAnimals]);

  const handleSelectAnimal = (animal: Animal) => {
    setSelectedAnimal(animal);
    setDiscoveredIds((prev) =>
      prev.includes(animal.id) ? prev : [...prev, animal.id]
    );
  };

  const handleFeedSuccess = (animalId: string) => {
    setFedIds((prev) =>
      prev.includes(animalId) ? prev : [...prev, animalId]
    );
  };

  const handleResetProgress = () => {
    setDiscoveredIds([]);
    setFedIds([]);
  };

  const handleSurpriseMe = () => {
    const undiscovered = ANIMALS.filter((a) => !discoveredIds.includes(a.id));
    const pool = undiscovered.length > 0 ? undiscovered : ANIMALS;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setActiveBiomeId(pick.biomeId);
    handleSelectAnimal(pick);
  };

  const handleDiscoverFromQuiz = (animalId: string) => {
    setDiscoveredIds((prev) =>
      prev.includes(animalId) ? prev : [...prev, animalId]
    );
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-700 ${
        sleepyMode
          ? "bg-slate-950 text-indigo-50"
          : "bg-gradient-to-b from-sky-50 via-amber-50/40 to-emerald-50 text-slate-900"
      }`}
    >
      {/* Header */}
      <header className="max-w-5xl mx-auto px-4 pt-5 pb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-2xl shadow-md">
            🦁
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black tracking-tight leading-none">
              WildWonder
            </h1>
            <p
              className={`text-xs font-bold ${
                sleepyMode ? "text-indigo-300" : "text-slate-500"
              }`}
            >
              Kids Animal Explorer
            </p>
          </div>
        </div>

        {/* Action Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setSearchOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white px-3.5 py-2 text-xs sm:text-sm font-black shadow-sm transition cursor-pointer"
          >
            <Search className="w-4 h-4" />
            Find
          </button>

          <button
            onClick={handleSurpriseMe}
            className="inline-flex items-center gap-1.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white px-3.5 py-2 text-xs sm:text-sm font-black shadow-sm transition cursor-pointer"
          >
            <Dices className="w-4 h-4" />
            Surprise Me!
          </button>

          <button
            onClick={() => setQuizOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-2xl bg-violet-500 hover:bg-violet-600 text-white px-3.5 py-2 text-xs sm:text-sm font-black shadow-sm transition cursor-pointer"
          >
            <HelpCircle className="w-4 h-4" />
            Sound Quiz
          </button>

          <button
            onClick={() => setColoringOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-2xl bg-pink-500 hover:bg-pink-600 text-white px-3.5 py-2 text-xs sm:text-sm font-black shadow-sm transition cursor-pointer"
          >
            <Palette className="w-4 h-4" />
            Color
          </button>

          <button
            onClick={() => setCardOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white px-3.5 py-2 text-xs sm:text-sm font-black shadow-sm transition cursor-pointer"
          >
            <Camera className="w-4 h-4" />
            Card
          </button>

          <button
            onClick={() => setPassportOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-900 px-3.5 py-2 text-xs sm:text-sm font-black shadow-sm transition cursor-pointer"
          >
            <BookOpen className="w-4 h-4" />
            Passport ({discoveredIds.length}/{ANIMALS.length})
          </button>

          <button
            onClick={() => setSleepyMode((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 rounded-2xl px-3.5 py-2 text-xs sm:text-sm font-black shadow-sm transition cursor-pointer ${
              sleepyMode
                ? "bg-indigo-600 text-white hover:bg-indigo-500"
                : "bg-indigo-100 text-indigo-900 hover:bg-indigo-200"
            }`}
            title="Toggle Sleepy Safari Bedtime Mode"
          >
            {sleepyMode ? (
              <>
                <Sun className="w-4 h-4 text-amber-300" /> Day Mode
              </>
            ) : (
              <>
                <Moon className="w-4 h-4" /> Sleepy Safari
              </>
            )}
          </button>

          <button
            onClick={() => setMuted((prev) => !prev)}
            className={`rounded-2xl p-2 shadow-sm transition cursor-pointer ${
              sleepyMode
                ? "bg-slate-800 text-indigo-100 hover:bg-slate-700"
                : "bg-white text-slate-700 hover:bg-slate-100"
            }`}
            aria-label={muted ? "Unmute sound" : "Mute sound"}
            title={muted ? "Unmute sound" : "Mute sound"}
          >
            {muted ? (
              <VolumeX className="w-5 h-5 text-rose-500" />
            ) : (
              <Volume2 className="w-5 h-5" />
            )}
          </button>

          <button
            onClick={() => setParentGateOpen(true)}
            className={`inline-flex items-center gap-1 rounded-2xl px-3 py-2 text-xs font-extrabold shadow-sm transition cursor-pointer ${
              sleepyMode
                ? "bg-slate-800 text-indigo-200 hover:bg-slate-700"
                : "bg-white text-slate-600 hover:bg-slate-100"
            }`}
          >
            <ShieldCheck className="w-4 h-4 text-emerald-500" /> Grown-ups
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 pb-10 space-y-5">
        {/* Daily Explorer Quest Banner */}
        {(() => {
          const questBiome = BIOMES[questBiomeIdx] ?? BIOMES[0];
          const questAnimals = ANIMALS.filter(
            (a) => a.biomeId === questBiome.id
          );
          const questDoneCount = questAnimals.filter((a) =>
            discoveredIds.includes(a.id)
          ).length;
          const questTarget = Math.min(3, questAnimals.length);
          const questComplete = questDoneCount >= questTarget;

          return (
            <div
              className={`rounded-2xl px-4 py-2.5 border-2 flex flex-wrap items-center justify-between gap-2 ${
                sleepyMode
                  ? "bg-indigo-950/70 border-indigo-800 text-indigo-100"
                  : questComplete
                  ? "bg-emerald-50 border-emerald-300 text-emerald-900"
                  : "bg-white/90 border-amber-200 text-slate-800 shadow-sm"
              }`}
            >
              <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold">
                {questComplete ? (
                  <Trophy className="w-4 h-4 text-amber-500 shrink-0" />
                ) : (
                  <Compass className="w-4 h-4 text-sky-500 shrink-0" />
                )}
                <span>
                  {questComplete
                    ? `Daily Quest Complete! You explored ${questBiome.name}!`
                    : `Today's Quest: Discover ${questTarget} friends in ${questBiome.name} ${questBiome.emoji}`}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-amber-100 text-amber-900 px-2.5 py-0.5 text-xs font-black">
                  {Math.min(questDoneCount, questTarget)}/{questTarget}
                </span>
                {!questComplete && activeBiomeId !== questBiome.id && (
                  <button
                    onClick={() => setActiveBiomeId(questBiome.id)}
                    className="rounded-xl bg-slate-900 hover:bg-slate-800 text-white px-2.5 py-1 text-xs font-extrabold cursor-pointer"
                  >
                    Go →
                  </button>
                )}
              </div>
            </div>
          );
        })()}

        {/* Biome Selector Tabs */}
        <div className="flex gap-2.5 overflow-x-auto pb-1">
          {BIOMES.map((biome) => {
            const isActive = biome.id === activeBiomeId;
            return (
              <button
                key={biome.id}
                onClick={() => setActiveBiomeId(biome.id)}
                className={`flex items-center gap-2 shrink-0 rounded-2xl px-4 py-2.5 text-sm font-black transition cursor-pointer border-2 ${
                  isActive
                    ? "bg-slate-900 text-white border-slate-900 shadow-md scale-[1.02]"
                    : sleepyMode
                    ? "bg-slate-900/60 text-indigo-200 border-indigo-800 hover:bg-slate-800"
                    : "bg-white text-slate-700 border-slate-200 hover:border-amber-300"
                }`}
              >
                <span className="text-xl">{biome.emoji}</span>
                <span>{biome.name}</span>
              </button>
            );
          })}
        </div>

        {/* Living Biome Explorer */}
        <BiomeExplorer
          biomes={BIOMES}
          activeBiome={activeBiome}
          onSelectBiome={setActiveBiomeId}
          animals={ANIMALS}
          discoveredIds={discoveredIds}
          fedIds={fedIds}
          sleepyMode={sleepyMode}
          onSelectAnimal={handleSelectAnimal}
        />

        {/* Kid-Friendly Bottom Quest Bar */}
        <div
          className={`rounded-3xl p-4 border-2 flex flex-col sm:flex-row items-center justify-between gap-3 ${
            sleepyMode
              ? "bg-indigo-950/70 border-indigo-800"
              : "bg-white border-amber-200 shadow-sm"
          }`}
        >
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-amber-500 shrink-0" />
            <p className="text-sm font-bold">
              {sleepyMode
                ? tourPlaying
                  ? `Reading bedtime story: ${
                      biomeAnimals[tourIndex % biomeAnimals.length]?.name ?? ""
                    }...`
                  : "Sleepy Safari is on! Tap any animal or start the Bedtime Tour."
                : "Tap an animal in the scene to hear its sound, compare its size, and feed it!"}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {sleepyMode && (
              <button
                onClick={() => {
                  if (tourPlaying) {
                    setTourPlaying(false);
                    stopSpeaking();
                  } else {
                    setTourIndex(0);
                    setTourPlaying(true);
                  }
                }}
                className={`rounded-2xl px-3.5 py-2 text-xs font-black shadow-sm transition cursor-pointer ${
                  tourPlaying
                    ? "bg-rose-500 hover:bg-rose-600 text-white"
                    : "bg-indigo-500 hover:bg-indigo-600 text-white"
                }`}
              >
                {tourPlaying ? "⏹ Stop Tour" : "🌙 Bedtime Tour"}
              </button>
            )}
            {biomeAnimals.map((animal) => (
              <button
                key={animal.id}
                onClick={() => handleSelectAnimal(animal)}
                className={`w-10 h-10 rounded-full flex items-center justify-center text-xl border-2 transition hover:scale-110 cursor-pointer ${
                  discoveredIds.includes(animal.id)
                    ? "bg-amber-100 border-amber-400"
                    : sleepyMode
                    ? "bg-slate-800 border-slate-700"
                    : "bg-slate-100 border-slate-200"
                }`}
                title={animal.name}
              >
                {animal.emoji}
              </button>
            ))}
          </div>
        </div>
      </main>

      {/* Modals */}
      <AnimalModal
        animal={selectedAnimal}
        muted={muted}
        sleepyMode={sleepyMode}
        isFed={selectedAnimal ? fedIds.includes(selectedAnimal.id) : false}
        onClose={() => setSelectedAnimal(null)}
        onFeedAnimal={handleFeedSuccess}
      />

      <PassportModal
        open={passportOpen}
        discoveredIds={discoveredIds}
        fedIds={fedIds}
        onClose={() => setPassportOpen(false)}
        onSelectAnimal={handleSelectAnimal}
      />

      <ParentalGateModal
        open={parentGateOpen}
        muted={muted}
        discoveredIds={discoveredIds}
        fedIds={fedIds}
        onToggleMute={() => setMuted((prev) => !prev)}
        onResetProgress={handleResetProgress}
        onClose={() => setParentGateOpen(false)}
      />

      <ColoringModal
        open={coloringOpen}
        muted={muted}
        onClose={() => setColoringOpen(false)}
      />

      <PhotoFrameModal
        open={cardOpen}
        discoveredIds={discoveredIds}
        muted={muted}
        onClose={() => setCardOpen(false)}
      />

      <QuizModal
        open={quizOpen}
        muted={muted}
        onClose={() => setQuizOpen(false)}
        onDiscoverAnimal={handleDiscoverFromQuiz}
      />

      <SearchModal
        open={searchOpen}
        discoveredIds={discoveredIds}
        fedIds={fedIds}
        onClose={() => setSearchOpen(false)}
        onSelectAnimal={(animal) => {
          setActiveBiomeId(animal.biomeId);
          handleSelectAnimal(animal);
        }}
      />
    </div>
  );
}
