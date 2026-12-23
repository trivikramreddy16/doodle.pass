import { useEffect, useRef, useState } from "react";
import Loading from "../../components/Loading.jsx";

const DEFAULT_REACTIONS = [
  { id: "heart", emoji: "❤️", label: "Love it" },
  { id: "laugh", emoji: "😂", label: "Haha" },
  { id: "wow", emoji: "✨", label: "Whoa" },
  { id: "applause", emoji: "👏", label: "Nice!" },
];

export default function DoodleViewer({
  doodle,
  isLoading = false,
  onReact,
  onNext,
  onReplyWithDoodle,
  onPlayReactionPop,
  reactions = DEFAULT_REACTIONS,
  animateStrokes = true,
}) {
  const canvasRef = useRef(null);
  const [reactionOverride, setReactionOverride] = useState({
    doodleId: null,
    reaction: null,
  });
  const [replayTrigger, setReplayTrigger] = useState(0);

  // Reset reaction when doodle changes
  const selectedReaction =
    reactionOverride.doodleId === doodle?.id
      ? reactionOverride.reaction
      : doodle?.userReaction || null;

  // Render vector strokes
  useEffect(() => {
    if (!doodle?.strokes || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    const width = doodle.width || 600;
    const height = doodle.height || 450;
    const dpr = window.devicePixelRatio || 1;

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    canvas.style.width = "100%";
    canvas.style.height = "100%";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    let animationFrameId;
    let cancelled = false;

    const drawSingleStroke = (stroke) => {
      const points = stroke.points || [];

      if (!points.length) return;

      const color = stroke.color || "#2B2927";
      const size = stroke.size || 4;

      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = size;

      if (points.length === 1) {
        ctx.beginPath();
        ctx.arc(points[0].x, points[0].y, size / 2, 0, Math.PI * 2);
        ctx.fill();
        return;
      }

      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);

      for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i].x, points[i].y);
      }

      ctx.stroke();
    };

    const clearCanvas = () => {
      ctx.clearRect(0, 0, width, height);
    };

    if (!animateStrokes) {
      clearCanvas();
      doodle.strokes.forEach(drawSingleStroke);
      return;
    }

    const segments = [];

    doodle.strokes.forEach((stroke) => {
      const points = stroke.points || [];

      if (points.length === 1) {
        segments.push({
          type: "dot",
          point: points[0],
          color: stroke.color,
          size: stroke.size,
        });
      } else {
        for (let i = 1; i < points.length; i++) {
          segments.push({
            type: "line",
            from: points[i - 1],
            to: points[i],
            color: stroke.color,
            size: stroke.size,
          });
        }
      }
    });

    clearCanvas();

    let index = 0;

    const segmentsPerFrame = Math.max(2, Math.ceil(segments.length / 90));

    const step = () => {
      if (cancelled) return;

      const limit = Math.min(index + segmentsPerFrame, segments.length);

      for (; index < limit; index++) {
        const segment = segments[index];

        const color = segment.color || "#2B2927";
        const size = segment.size || 4;

        ctx.strokeStyle = color;
        ctx.fillStyle = color;
        ctx.lineWidth = size;

        ctx.beginPath();

        if (segment.type === "dot") {
          ctx.arc(segment.point.x, segment.point.y, size / 2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.moveTo(segment.from.x, segment.from.y);
          ctx.lineTo(segment.to.x, segment.to.y);
          ctx.stroke();
        }
      }

      if (index < segments.length) {
        animationFrameId = requestAnimationFrame(step);
      }
    };

    if (segments.length) {
      animationFrameId = requestAnimationFrame(step);
    }

    return () => {
      cancelled = true;
      cancelAnimationFrame(animationFrameId);
    };
  }, [doodle, animateStrokes, replayTrigger]);

  if (isLoading) {
    return (
      <Loading
        message="Unfolding a stranger's doodle..."
        subtext="Checking the mailbox for fresh ink"
      />
    );
  }

  if (!doodle) {
    return (
      <div className="paper-surface viewer-empty">
        <p className="viewer-empty-title">The mailbox is quiet right now.</p>

        <p className="viewer-empty-sub">
          No fresh doodles waiting. Try checking again or sketch one first!
        </p>

        {onNext && (
          <button
            type="button"
            className="sketch-btn sketch-btn-primary"
            onClick={onNext}
          >
            Check again
          </button>
        )}
      </div>
    );
  }

  const handleReactClick = (reactionId) => {
    const nextValue = selectedReaction === reactionId ? null : reactionId;

    setReactionOverride({
      doodleId: doodle.id,
      reaction: nextValue,
    });

    if (nextValue) {
      onPlayReactionPop?.();
    }

    onReact?.(doodle.id, nextValue);
  };

  const hasStrokes = Array.isArray(doodle.strokes);

  return (
    <>
      <style>{`
        .viewer-shell {
          width: 100%;
          max-width: 580px;
          margin: 1rem auto;
          padding: 0 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.9rem;
        }

        .viewer-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 0.5rem;
          padding: 0 0.25rem;
          font-size: 0.92rem;
          color: var(--ink-secondary, #6B655D);
        }

        .viewer-prompt-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          background: var(--accent-pencil, #FFD166);
          color: var(--ink-primary, #2B2927);
          border: 1.5px solid var(--border-sketch, #2B2927);
          border-radius: 12px 4px 10px 4px;
          padding: 0.15rem 0.6rem;
          font-weight: 700;
          font-size: 0.85rem;
        }

        .viewer-origin {
          display: flex;
          align-items: center;
          gap: 0.45rem;
          font-size: 0.85rem;
        }

        .viewer-frame {
          position: relative;
          width: 100%;
          aspect-ratio: 4 / 3;
          background-color: #FFFFFF;
          background-image: radial-gradient(
            #EAE5DC 1px,
            transparent 1px
          );
          background-size: 18px 18px;
          border: 2px solid var(--border-sketch, #2B2927);
          border-radius: 25px 12px 22px 12px;
          box-shadow: 4px 5px 0 var(--border-sketch, #2B2927);
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .viewer-media {
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
        }

        .viewer-canvas {
          width: 100%;
          height: 100%;
          display: block;
        }

        .viewer-replay-btn {
          position: absolute;
          bottom: 0.65rem;
          right: 0.65rem;
          background: var(--bg-card, #FCFAF5);
          border: 1.5px solid var(--border-sketch, #2B2927);
          border-radius: 999px;
          padding: 0.25rem 0.65rem;
          font-size: 0.78rem;
          font-weight: 700;
          box-shadow: 2px 2px 0 var(--border-sketch, #2B2927);
          cursor: pointer;
        }

        .viewer-caption {
          margin: 0;
          padding: 0.45rem 0.75rem;
          background: var(--bg-card, #FCFAF5);
          border-left: 3px solid var(--border-sketch, #2B2927);
          font-size: 0.98rem;
          color: var(--ink-primary, #2B2927);
        }

        .viewer-actions {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 0.75rem;
          margin-top: 0.15rem;
        }

        .reaction-group {
          display: flex;
          align-items: center;
          gap: 0.45rem;
          flex-wrap: wrap;
        }

        .reaction-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          padding: 0.4rem 0.7rem;
          background: var(--bg-card, #FCFAF5);
          border: 2px solid var(--border-sketch, #2B2927);
          border-radius: 18px 6px 16px 6px;
          font-size: 1rem;
          box-shadow: 2px 2px 0 var(--border-sketch, #2B2927);
          transition: transform 0.12s ease;
          cursor: pointer;
        }

        .reaction-pill:hover {
          transform: translateY(-2px);
        }

        .reaction-pill.is-active {
          background: var(--accent-pencil, #FFD166);
          transform: translate(1px, 1px);
          box-shadow: 1px 1px 0 var(--border-sketch, #2B2927);
        }

        .reaction-count {
          font-size: 0.82rem;
          font-weight: 700;
        }

        .nav-group {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-left: auto;
        }

        .sketch-btn {
          padding: 0.5rem 1rem;
          font-size: 0.98rem;
          font-weight: 700;
          border: 2px solid var(--border-sketch, #2B2927);
          border-radius: 20px 6px 18px 6px;
          box-shadow: 3px 3px 0 var(--border-sketch, #2B2927);
          transition: transform 0.1s ease;
          cursor: pointer;
        }

        .sketch-btn:active {
          transform: translate(2px, 2px);
          box-shadow: 1px 1px 0 var(--border-sketch, #2B2927);
        }

        .sketch-btn-secondary {
          background: var(--bg-card, #FCFAF5);
          color: var(--ink-primary, #2B2927);
        }

        .sketch-btn-primary {
          background: var(--ink-primary, #2B2927);
          color: var(--bg-paper, #FAF8F5);
        }

        .viewer-empty {
          max-width: 420px;
          margin: 2rem auto;
          padding: 2rem 1.5rem;
        }

        .viewer-empty-title {
          font-weight: 700;
          font-size: 1.15rem;
        }

        .viewer-empty-sub {
          color: var(--ink-secondary, #6B655D);
        }

        @media (max-width: 420px) {
          .viewer-actions {
            align-items: flex-start;
            flex-direction: column;
          }

          .nav-group {
            margin-left: 0;
          }
        }
      `}</style>

      <div className="viewer-shell">
        {/* Metadata */}
        <div className="viewer-meta">
          {doodle.prompt && (
            <span className="viewer-prompt-badge">✏️ {doodle.prompt}</span>
          )}

          <span className="viewer-origin">🎨 Anonymous artist</span>
        </div>

        {/* Drawing */}
        <div className="viewer-frame">
          {hasStrokes ? (
            <canvas
              ref={canvasRef}
              className="viewer-canvas"
              aria-label="Animated doodle drawing"
            />
          ) : doodle.imageUrl ? (
            <img
              src={doodle.imageUrl}
              alt={doodle.caption || "Shared doodle"}
              className="viewer-media"
            />
          ) : (
            <p>No drawing available.</p>
          )}

          {hasStrokes && animateStrokes && (
            <button
              type="button"
              className="viewer-replay-btn"
              onClick={() => setReplayTrigger((value) => value + 1)}
            >
              ↻ Replay
            </button>
          )}
        </div>

        {/* Caption */}
        {doodle.caption && <p className="viewer-caption">{doodle.caption}</p>}

        {/* Reactions and navigation */}
        <div className="viewer-actions">
          <div className="reaction-group">
            {reactions.map((reaction) => {
              const active = selectedReaction === reaction.id;

              const count = doodle.reactionCounts?.[reaction.id] || 0;

              return (
                <button
                  key={reaction.id}
                  type="button"
                  className={`reaction-pill ${active ? "is-active" : ""}`}
                  onClick={() => handleReactClick(reaction.id)}
                  aria-label={reaction.label}
                  aria-pressed={active}
                  title={reaction.label}
                >
                  <span>{reaction.emoji}</span>

                  {count > 0 && <span className="reaction-count">{count}</span>}
                </button>
              );
            })}
          </div>

          <div className="nav-group">
            {onReplyWithDoodle && (
              <button
                type="button"
                className="sketch-btn sketch-btn-secondary"
                onClick={() => onReplyWithDoodle(doodle)}
              >
                ✏️ Reply with doodle
              </button>
            )}

            {onNext && (
              <button
                type="button"
                className="sketch-btn sketch-btn-primary"
                onClick={onNext}
              >
                Next doodle →
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
