import Navbar from "../../Components/Navbar.jsx";
import Footer from "../../Components/Footer.jsx";
import Button from "../../Components/Button.jsx";
import PreviewCard from "../../Components/PreviewCard.jsx";

function LandingPage({
  errorMsg,
  isMuted,
  onToggleMute,
  onOpenAbout,
  onStartExchange,
  onStartDrawing,
  liveCount,
}) {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#FAF8F5] text-zinc-900">
      <Navbar
        isMuted={isMuted}
        onToggleMute={onToggleMute}
        onOpenAbout={onOpenAbout}
        liveCount={liveCount}
      />

      <main className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-10 flex-1 flex items-center">
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-5 text-center md:text-left">
            <p className="inline-block px-3 py-1 rounded-full bg-amber-100 border border-zinc-900 text-xs font-semibold tracking-wide uppercase">
              Anonymous Sketch Exchange
            </p>

            <h1 className="text-4xl sm:text-5xl font-bold leading-tight tracking-tight font-['Fredoka',sans-serif]">
              Get a stranger&apos;s doodle. Pass one on.
            </h1>

            <p className="text-base sm:text-lg text-zinc-600 max-w-md mx-auto md:mx-0">
              No accounts, no feeds, no pressure. Unbox a quick sketch from
              somewhere else, then draw something back into the loop.
            </p>
            {errorMsg && (
              <p className="text-sm text-rose-600 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 text-center">
                {errorMsg}
              </p>
            )}

            <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start pt-2">
              <Button size="lg" onClick={onStartExchange}>
                Open a Doodle
              </Button>
              <Button variant="secondary" size="lg" onClick={onStartDrawing}>
                Draw First
              </Button>
            </div>
          </div>

          <PreviewCard onStartDrawing={onStartDrawing} />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default LandingPage;
