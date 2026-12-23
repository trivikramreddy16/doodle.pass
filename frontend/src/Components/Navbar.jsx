import { Volume2, VolumeX, HelpCircle, Pencil } from "lucide-react";

export default function Navbar({
  isMuted,
  onToggleMute,
  onOpenAbout,
  liveCount = null,
}) {
  return (
    <header className="w-full max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between select-none">
      {/* Left: Brand Logo + Live Counter */}
      <div className="flex items-center gap-3">
        <a
          href="/"
          className="group flex items-center gap-2 focus:outline-none"
        >
          {/* Tilted Sketchy Logo Badge */}
          <div className="w-9 h-9 rounded-xl bg-amber-300 border-2 border-zinc-900 shadow-[2px_2px_0px_#18181b] flex items-center justify-center -rotate-3 group-hover:rotate-0 transition-transform">
            <Pencil className="w-4 h-4 text-zinc-900 stroke-[2.5]" />
          </div>

          <span className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 font-['Fredoka',sans-serif]">
            doodle<span className="text-amber-500">.</span>pass
          </span>
        </a>

        {/* Subtle Live Strangers Pill */}
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/80 border border-zinc-300 text-xs font-medium text-zinc-600">
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-75" />
            <span className="relative h-2 w-2 rounded-full bg-emerald-500" />
          </span>

          {typeof liveCount === "number" && (
            <span className="font-bold" title="Total doodles exchanged">
              {liveCount.toLocaleString()} Strangers Online
            </span>
          )}
        </div>
      </div>

      {/* Right: Tactile Icon Buttons */}
      <nav className="flex items-center gap-2.5">
        {/* Sound Toggle */}
        <button
          type="button"
          onClick={onToggleMute}
          aria-label={isMuted ? "Unmute sound effects" : "Mute sound effects"}
          title={isMuted ? "Unmute sounds" : "Mute sounds"}
          className="w-9 h-9 rounded-xl bg-white border-2 border-zinc-900 shadow-[2px_2px_0px_#18181b] flex items-center justify-center text-zinc-800 hover:bg-zinc-50 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
        >
          {isMuted ? (
            <VolumeX className="w-4 h-4 text-zinc-400 stroke-[2.5]" />
          ) : (
            <Volume2 className="w-4 h-4 text-zinc-900 stroke-[2.5]" />
          )}
        </button>

        {/* How it works / Rules */}
        <button
          type="button"
          onClick={onOpenAbout}
          aria-label="How it works"
          title="How it works"
          className="w-9 h-9 rounded-xl bg-white border-2 border-zinc-900 shadow-[2px_2px_0px_#18181b] flex items-center justify-center text-zinc-800 hover:bg-amber-100 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
        >
          <HelpCircle className="w-4 h-4 text-zinc-900 stroke-[2.5]" />
        </button>
      </nav>
    </header>
  );
}
