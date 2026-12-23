import { useState } from "react";
import {
  CoffeeDoodle,
  PaperPlaneDoodle,
  SunshineDoodle,
  FlowerDoodle,
  PlantDoodle,
  ButterflyDoodle,
  MushroomDoodle,
  MoonDoodle,
  WateringCanDoodle,
} from "./DoodleIllustrations";

const PREVIEW_SAMPLES = [
  {
    prompt: "Coffee + rain",
    caption: "Needs one more sugar.",
    Illustration: CoffeeDoodle,
    from: "Anonymous",
    tag: "Sample #01",
  },
  {
    prompt: "Paper plane",
    caption: "Aimed at a stranger.",
    Illustration: PaperPlaneDoodle,
    from: "Night owl",
    tag: "Sample #02",
  },
  {
    prompt: "Little sunshine",
    caption: "Saving this for a cloudy day.",
    Illustration: SunshineDoodle,
    from: "Somewhere",
    tag: "Sample #03",
  },
  {
    prompt: "Little flower",
    caption: "Growing at my own pace.",
    Illustration: FlowerDoodle,
    from: "Daydreamer",
    tag: "Sample #04",
  },
  {
    prompt: "Little plant",
    caption: "A little love goes a long way.",
    Illustration: PlantDoodle,
    from: "Green soul",
    tag: "Sample #05",
  },
  {
    prompt: "Butterfly",
    caption: "Somewhere between here and there.",
    Illustration: ButterflyDoodle,
    from: "Wanderer",
    tag: "Sample #06",
  },
  {
    prompt: "Tiny mushroom",
    caption: "Magic grows in quiet places.",
    Illustration: MushroomDoodle,
    from: "Forest friend",
    tag: "Sample #07",
  },
  {
    prompt: "Little moon",
    caption: "Meet me where the stars are.",
    Illustration: MoonDoodle,
    from: "Night owl",
    tag: "Sample #08",
  },
  {
    prompt: "Watering can",
    caption: "Remember to water your dreams.",
    Illustration: WateringCanDoodle,
    from: "Little things",
    tag: "Sample #09",
  },
];

export default function PreviewCard({ onStartDrawing }) {
  const [sampleIndex, setSampleIndex] = useState(0);

  const sample = PREVIEW_SAMPLES[sampleIndex];

  const nextSample = () => {
    setSampleIndex((prev) => (prev + 1) % PREVIEW_SAMPLES.length);
  };

  return (
    <div className="flex justify-center">
      <div className="relative w-full max-w-xs">
        {/* Back paper */}
        <div
          className="absolute inset-0 rounded-2xl
          bg-[#E8DCC5] border-2 border-zinc-900
          rotate-3 translate-x-2 translate-y-2"
        />

        {/* Main postcard */}
        <div
          className="relative aspect-4/5 rounded-2xl
          bg-[#FAF8F2] border-2 border-zinc-900
          shadow-[4px_4px_0px_#18181b] p-4
          flex flex-col justify-between
          -rotate-1 hover:rotate-0
          hover:-translate-y-1
          transition-all duration-300"
        >
          {/* Header */}
          <div className="flex items-center justify-between">
            <span
              className="text-[10px] font-bold tracking-widest
              bg-[#FFD166] px-2 py-1 rounded-md
              text-zinc-900"
            >
              SAMPLE DOODLE
            </span>

            <button
              onClick={nextSample}
              aria-label="Next sample"
              className="p-2 rounded-full hover:bg-zinc-200
                transition-colors"
            >
              ↻
            </button>
          </div>

          {/* Doodle area */}
          <div
            className="flex-1 my-3 rounded-xl
            border border-dashed border-zinc-300
            bg-white/60 flex flex-col
            items-center justify-center gap-3"
          >
            <div className="transition-all duration-300 hover:scale-105">
              <sample.Illustration />
            </div>

            <p className="font-bold text-zinc-800">{sample.prompt}</p>

            <p className="text-xs text-zinc-400">A little moment, captured.</p>
          </div>

          {/* Caption */}
          <p className="text-sm italic text-zinc-700">"{sample.caption}"</p>

          {/* Footer */}
          <div
            className="pt-3 mt-3 border-t border-zinc-200
            flex items-center justify-between
            text-[10px] text-zinc-500"
          >
            <span>From: {sample.from}</span>
            <span>{sample.tag}</span>
          </div>

          {/* CTA */}
          <button
            onClick={onStartDrawing}
            className="mt-3 w-full rounded-xl
              bg-[#FFD166] border-2 border-zinc-900
              py-2.5 text-sm font-bold text-zinc-900
              shadow-[2px_2px_0px_#18181b]
              hover:translate-y-0.5
              hover:shadow-none transition-all"
          >
            Send your own →
          </button>
        </div>
      </div>
    </div>
  );
}
