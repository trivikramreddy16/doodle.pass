import {
  useState,
  useCallback,
  useRef,
  useEffect,
} from "react";
import Navbar from "./Components/Navbar.jsx";
import Footer from "./Components/Footer.jsx";
import Loading from "./components/Loading.jsx";
import Button from "./Components/Button";
import LandingPage from "./features/landing/LandingPage.jsx";
import DoodleViewer from "./features/doodle-viewer/DoodleViewer.jsx";
import DrawingCanvas from "./features/drawing/DrawingCanvas.jsx";
import {
  fetchRandomDoodle,
  submitDoodle,
  fetchDoodleStats,
} from "./utils/doodleApi.js";
import { useSoundEffects } from "./hooks/useSoundEffects.js";

export default function App() {
  // 'landing' | 'loading' | 'viewing' | 'drawing' | 'sent'
  const [phase, setPhase] = useState("landing");
  const [loadingText, setLoadingText] = useState(
    "Finding a stranger’s doodle...",
  );
  const [errorMsg, setErrorMsg] = useState("");
  const [currentDoodle, setCurrentDoodle] = useState(null);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [totalDoodles, setTotalDoodles] = useState(null);
  const seenIdsRef = useRef([]);

  const refreshStats = useCallback(async (signal) => {
    const count = await fetchDoodleStats(signal);
    if (count !== null) {
      setTotalDoodles(count);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    let cancelled = false;

    async function loadStats() {
      const count = await fetchDoodleStats(controller.signal);
      if (!cancelled && count !== null) {
        setTotalDoodles(count);
      }
    }

    loadStats();

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, []);

  const {
    isMuted,
    toggleMute,
    playPencilTick,
    playReactionPop,
    playSendWhoosh,
  } = useSoundEffects(false);

  const handleStartExchange = useCallback(async () => {
    setErrorMsg("");
    setLoadingText("Finding a stranger's doodle...");
    setPhase("loading");

    try {
      const doodle = await fetchRandomDoodle(seenIdsRef.current);
      if (doodle?.id && !seenIdsRef.current.includes(doodle.id)) {
        seenIdsRef.current = [...seenIdsRef.current.slice(-29), doodle.id];
      }
      setCurrentDoodle(doodle);
      setPhase("viewing");
    } catch (err) {
      setErrorMsg(
        err.status === 404
          ? "No doodles in the pool yet—draw the first one!"
          : err.message || "Could not load a doodle.",
      );
      setPhase("landing");
    }
  }, []);

  const handleStartDrawing = useCallback(() => {
    setErrorMsg("");
    setPhase("drawing");
  }, []);

  const handleSubmitDoodle = useCallback(
    async (doodlePayload) => {
      setErrorMsg("");
      setLoadingText("Folding and sending to a stranger...");
      setPhase("loading");

      try {
        const saved = await submitDoodle(doodlePayload);
        setTotalDoodles((prev) => (typeof prev === "number" ? prev + 1 : prev));
        refreshStats(); // Re-syncs with server count if available
        playSendWhoosh(); // Play after successful send (or right before submit if you prefer instant feedback)
        setCurrentDoodle(saved);
        setPhase("sent");
      } catch (err) {
        setErrorMsg(err.message || "Could not send your doodle. Try again.");
        setPhase("drawing");
      }
    },
    [playSendWhoosh],
  );

  if (phase === "landing") {
    return (
      <>
        <LandingPage
          errorMsg={errorMsg}
          isMuted={isMuted}
          liveCount={totalDoodles}
          onToggleMute={toggleMute}
          onOpenAbout={() => setIsAboutOpen(true)}
          onStartExchange={handleStartExchange}
          onStartDrawing={handleStartDrawing}
        />
        {isAboutOpen && <AboutOverlay onClose={() => setIsAboutOpen(false)} />}
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#FAF8F5] text-zinc-900">
      <Navbar
        isMuted={isMuted}
        liveCount={totalDoodles}
        onToggleMute={toggleMute}
        onOpenAbout={() => setIsAboutOpen(true)}
      />

      <main className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-6 flex-1 flex items-center justify-center">
        {phase === "loading" && <Loading message={loadingText} />}

        {phase === "viewing" && currentDoodle && (
          <DoodleViewer
            doodle={currentDoodle}
            onReplyWithDoodle={handleStartDrawing}
            onNext={handleStartExchange}
            onPlayReactionPop={playReactionPop}
          />
        )}

        {phase === "drawing" && (
          <div className="w-full">
            {errorMsg && (
              <p className="text-sm text-rose-600 mb-3 text-center">
                {errorMsg}
              </p>
            )}

            <DrawingCanvas
              replyToDoodle={currentDoodle}
              onSubmit={handleSubmitDoodle}
              onBack={() => setPhase(currentDoodle ? "viewing" : "landing")}
              onPencilTick={playPencilTick}
            />
          </div>
        )}

        {phase === "sent" && (
          <div className="w-full max-w-md rounded-2xl bg-white border-2 border-zinc-900 shadow-[4px_4px_0px_#18181b] p-6 text-center space-y-4">
            <h2 className="text-2xl font-bold font-['Fredoka',sans-serif]">
              Doodle sent into the wild!
            </h2>
            <p className="text-sm text-zinc-600">
              Your sketch is now queued for the next stranger who visits.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <Button onClick={handleStartExchange}>
                Receive Another Doodle
              </Button>
              <Button variant="secondary" onClick={() => setPhase("landing")}>
                Back to Home
              </Button>
            </div>
          </div>
        )}
      </main>

      <Footer />

      {isAboutOpen && <AboutOverlay onClose={() => setIsAboutOpen(false)} />}
    </div>
  );
}

function AboutOverlay({ onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 bg-zinc-900/40 backdrop-blur-[1px] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-[#FAF8F5] border-2 border-zinc-900 shadow-[4px_4px_0px_#18181b] p-6 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl font-bold font-['Fredoka',sans-serif]">
          How doodle.pass works
        </h2>
        <ul className="text-sm text-zinc-700 space-y-2 list-disc pl-5">
          <li>Open a doodle drawn by a random stranger.</li>
          <li>
            Leave a quick reaction, then sketch one back to keep the chain
            going.
          </li>
          <li>
            Keep drawings friendly—no hate speech, spam, or personal info.
          </li>
        </ul>
        <div className="pt-2 flex justify-end">
          <Button size="sm" onClick={onClose}>
            Got it
          </Button>
        </div>
      </div>
    </div>
  );
}
