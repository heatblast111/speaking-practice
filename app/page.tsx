"use client";
import { useEffect, useMemo, useState } from "react";
import { PROMPTS } from "@/data/prompts";
import Recorder from "@/components/Recorder";
import { speak, Accent } from "@/lib/tts";

type CategoryInfo = {
  key: 'two-simple' | 'two-complex' | 'three-simple' | 'three-complex' | 'four-simple' | 'four-complex';
  label: string;
};

const CATEGORIES: CategoryInfo[] = [
  { key: 'two-simple', label: 'Two-liners • Simple vocabulary' },
  { key: 'two-complex', label: 'Two-liners • Complex vocabulary' },
  { key: 'three-simple', label: 'Three-liners • Simple vocabulary' },
  { key: 'three-complex', label: 'Three-liners • Complex vocabulary' },
  { key: 'four-simple', label: 'Four-liners • Simple vocabulary' },
  { key: 'four-complex', label: 'Four-liners • Complex vocabulary' },
];

const ORDERED = PROMPTS; // already ordered by increasing difficulty

export default function Page() {
  const total = ORDERED.length;
  const [i, setI] = useState(0); // stage index
  const [accent, setAccent] = useState<Accent>('us');
  const [rate, setRate] = useState<number>(1);
  const current = ORDERED[i];
  const progress = Math.round(((i + 1) / total) * 100);

  const categoryLabel = useMemo(() => {
    const c = CATEGORIES.find(c => c.key === current.category);
    return c?.label ?? current.category;
  }, [current.category]);

  useEffect(() => {
    // Stop any ongoing TTS when navigating
    if (typeof window !== 'undefined' && window.speechSynthesis?.speaking) {
      window.speechSynthesis.cancel();
    }
  }, [i]);

  return (
    <main className="max-w-3xl mx-auto p-6 md:p-10">
      <header className="mb-6">
        <h1 className="text-2xl md:text-3xl font-semibold">Speak Practice</h1>
        <p className="text-gray-600 mt-1">Stage-based speaking drills with model audio (American/British) and microphone recording.</p>
      </header>

      <section className="mb-6">
        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
          <div className="h-full bg-black transition-all" style={{ width: progress + "%" }} />
        </div>
        <div className="flex items-center justify-between mt-2 text-sm text-gray-600">
          <span>Stage {i + 1} / {total}</span><br></br><br></br>
          <span>{progress}% complete</span>
        </div>
      </section>

      <section className="mb-6 flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">{categoryLabel}</span><br></br><br></br>
        <span className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">Select the accent: </span>
        <div className="flex items-center gap-2">
          <label className="badge cursor-pointer">
            <input
              type="radio"
              name="accent"
              className="mr-2"
              checked={accent === 'us'}
              onChange={() => setAccent('us')}
            />
            American
          </label>
          <label className="badge cursor-pointer">
            <input
              type="radio"
              name="accent"
              className="mr-2"
              checked={accent === 'uk'}
              onChange={() => setAccent('uk')}
            />
            British
          </label>
        </div>
        <div className="flex items-center gap-2 ml-auto text-sm">
          <label className="text-gray-700">speed</label>
          <input
            type="range"
            min={0.8}
            max={2}
            step={0.05}
            value={rate}
            onChange={(e) => setRate(parseFloat(e.target.value))}
          />
          <span className="w-10 text-right tabular-nums">{rate.toFixed(2)}×</span>
        </div>
      </section>

      <section className="mb-4 p-4 rounded-2xl border border-gray-200 bg-white">
        {/* <h2 className="font-medium mb-2">Model paragraph</h2>
        <div className="whitespace-pre-wrap leading-relaxed text-gray-900">{current.text}</div> */}
        <div className="mt-3 flex gap-2">
          <button className="inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium shadow-sm border border-black bg-black text-white hover:bg-gray-800 transition" onClick={() => speak(current.text, accent, rate)}>
            ▶️ Play model (TTS)
          </button>
          <button className="inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium shadow-sm border border-gray-200 hover:bg-gray-50 transition" onClick={() => window.speechSynthesis.cancel()}>
            ⏹️ Stop
          </button>
        </div>
      </section>

      <section className="mb-6 p-4 rounded-2xl border border-gray-200 bg-white">
        <h2 className="font-medium mb-2">Your turn</h2>
        <p className="text-sm text-gray-600 mb-3">Record yourself reading the paragraph. Then replay to compare.</p>
        <Recorder />
      </section>

      <section className="flex items-center justify-between">
        <button
          className="inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium shadow-sm border border-gray-200 hover:bg-gray-50 transition"
          onClick={() => setI(Math.max(0, i - 1))}
          disabled={i === 0}
        >
          ⟵ Previous
        </button>
        <div className="text-sm text-gray-600">Stage {i + 1} of {total}</div>
        {i < total - 1 ? (
          <button
            className="inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium shadow-sm border border-black bg-black text-white hover:bg-gray-800 transition"
            onClick={() => setI(Math.min(total - 1, i + 1))}
          >
            Next ⟶
          </button>
        ) : (
          <button className="inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium shadow-sm border border-black bg-black text-white hover:bg-gray-800 transition" onClick={() => setI(0)}>
            Restart
          </button>
        )}
      </section>

      <footer className="mt-10 text-xs text-gray-500">
        <h2 className="font-medium mb-2">text in the given speech</h2>
        <div className="whitespace-pre-wrap leading-relaxed text-gray-900">{current.text}</div>
        <p>This app uses your browser’s <span className="font-medium">SpeechSynthesis</span> for model audio and <span className="font-medium">MediaRecorder</span> for microphone recording. For best results, use Chrome or Edge over HTTPS.</p>
      </footer>
    </main>
  );
}
