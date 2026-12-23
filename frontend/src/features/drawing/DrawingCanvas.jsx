import { useCallback, useEffect, useRef, useState } from "react";
import Loading from "../../Components/Loading";

const INK_COLORS = [
  { id: "ink", value: "#2B2927", label: "Charcoal Ink" },
  { id: "crimson", value: "#D64550", label: "Crimson Pen" },
  { id: "cobalt", value: "#2B6CB0", label: "Cobalt Marker" },
  { id: "forest", value: "#2F855A", label: "Forest Green" },
  { id: "marigold", value: "#D97706", label: "Marigold" },
  { id: "plum", value: "#7B3FA0", label: "Plum" },
];

const BRUSH_SIZES = [
  { id: "fine", size: 3, label: "Fine tip" },
  { id: "medium", size: 7, label: "Marker" },
  { id: "bold", size: 15, label: "Chisel" },
];

const CANVAS_WIDTH = 600;
const CANVAS_HEIGHT = 450;

export default function DrawingCanvas({
  prompt = "",
  replyToDoodle = null,
  onSubmit,
  onBack,
  onPencilTick,
  isSubmitting = false,
}) {
  const canvasRef = useRef(null);
  const isDrawingRef = useRef(false);
  const currentStrokeRef = useRef(null);

  const [strokes, setStrokes] = useState([]);
  const [redoStack, setRedoStack] = useState([]);
  const [activeColor, setActiveColor] = useState(INK_COLORS[0].value);
  const [activeSize, setActiveSize] = useState(BRUSH_SIZES[1].size);
  const [isEraser, setIsEraser] = useState(false);
  const [caption, setCaption] = useState("");

  const redrawCanvas = useCallback(
    (committedStrokes, inProgressStroke = null) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const dpr = window.devicePixelRatio || 1;

      if (
        canvas.width !== CANVAS_WIDTH * dpr ||
        canvas.height !== CANVAS_HEIGHT * dpr
      ) {
        canvas.width = CANVAS_WIDTH * dpr;
        canvas.height = CANVAS_HEIGHT * dpr;
      }

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      const allStrokes = inProgressStroke
        ? [...committedStrokes, inProgressStroke]
        : committedStrokes;

      allStrokes.forEach((stroke) => {
        const pts = stroke.points;
        if (!pts || pts.length === 0) return;

        ctx.strokeStyle = stroke.color;
        ctx.fillStyle = stroke.color;
        ctx.lineWidth = stroke.size;

        if (pts.length === 1) {
          ctx.beginPath();
          ctx.arc(pts[0].x, pts[0].y, stroke.size / 2, 0, Math.PI * 2);
          ctx.fill();
          return;
        }

        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);

        for (let i = 1; i < pts.length; i++) {
          ctx.lineTo(pts[i].x, pts[i].y);
        }

        ctx.stroke();
      });

      ctx.restore();
    },
    [],
  );

  useEffect(() => {
    redrawCanvas(strokes, currentStrokeRef.current);
  }, [strokes, redrawCanvas]);

  const getCanvasPoint = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();

    return {
      x: ((e.clientX - rect.left) / rect.width) * CANVAS_WIDTH,
      y: ((e.clientY - rect.top) / rect.height) * CANVAS_HEIGHT,
    };
  };

  const handlePointerDown = (e) => {
    if (isSubmitting) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;

    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);

    isDrawingRef.current = true;

    currentStrokeRef.current = {
      color: isEraser ? "#FFFFFF" : activeColor,
      size: isEraser ? Math.max(activeSize * 2.2, 16) : activeSize,
      points: [getCanvasPoint(e)],
    };

    redrawCanvas(strokes, currentStrokeRef.current);
    onPencilTick()?.();
  };

  const handlePointerMove = (e) => {
    if (!isDrawingRef.current || !currentStrokeRef.current) return;

    e.preventDefault();

    const point = getCanvasPoint(e);
    const points = currentStrokeRef.current.points;
    const lastPoint = points[points.length - 1];

    if (
      lastPoint &&
      Math.hypot(point.x - lastPoint.x, point.y - lastPoint.y) < 1.2
    )
      return;

    points.push(point);
    redrawCanvas(strokes, currentStrokeRef.current);
    onPencilTick()?.();
  };

  const finishStroke = (e) => {
    if (!isDrawingRef.current || !currentStrokeRef.current) return;

    isDrawingRef.current = false;

    const completed = currentStrokeRef.current;
    currentStrokeRef.current = null;

    setStrokes((prev) => [...prev, completed]);
    setRedoStack([]);

    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleUndo = () => {
    if (!strokes.length || isSubmitting) return;

    const last = strokes[strokes.length - 1];
    setStrokes((prev) => prev.slice(0, -1));
    setRedoStack((prev) => [...prev, last]);
  };

  const handleRedo = () => {
    if (!redoStack.length || isSubmitting) return;

    const next = redoStack[redoStack.length - 1];
    setRedoStack((prev) => prev.slice(0, -1));
    setStrokes((prev) => [...prev, next]);
  };

  const handleClear = () => {
    if (!strokes.length || isSubmitting) return;

    setStrokes([]);
    setRedoStack([]);
    currentStrokeRef.current = null;
    isDrawingRef.current = false;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!strokes.length || isSubmitting || !onSubmit) return;

    const exportCanvas = document.createElement("canvas");
    exportCanvas.width = CANVAS_WIDTH;
    exportCanvas.height = CANVAS_HEIGHT;

    const ctx = exportCanvas.getContext("2d");
    if (!ctx) return;

    // White background
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    // Draw all strokes
    strokes.forEach((stroke) => {
      const pts = stroke.points;
      if (!pts.length) return;

      ctx.strokeStyle = stroke.color;
      ctx.fillStyle = stroke.color;
      ctx.lineWidth = stroke.size;

      if (pts.length === 1) {
        ctx.beginPath();
        ctx.arc(pts[0].x, pts[0].y, stroke.size / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);

        for (let i = 1; i < pts.length; i++) {
          ctx.lineTo(pts[i].x, pts[i].y);
        }

        ctx.stroke();
      }
    });

    // Export canvas as Blob
    exportCanvas.toBlob((blob) => {
      if (!blob) {
        console.error("Failed to export drawing");
        return;
      }

      onSubmit({
        blob,
        prompt: prompt || null,
        replyToId: replyToDoodle?.id || null,
        caption: caption.trim() || null,
        width: CANVAS_WIDTH,
        height: CANVAS_HEIGHT,
        strokes,
      });
    }, "image/png");
  };

  return (
    <>
      <style>{`
        .draw-shell {
          width: 100%;
          max-width: 580px;
          margin: 1rem auto;
          padding: 0 1rem;
          display: flex;
          flex-direction: column;
          gap: .85rem;
          box-sizing: border-box;
        }

        .draw-header, .draw-history-actions,
        .swatch-row, .brush-row, .draw-submit-row {
          display: flex;
          align-items: center;
          gap: .5rem;
          flex-wrap: wrap;
        }

        .draw-header { justify-content: space-between; }

        .draw-prompt-pill {
          background: var(--accent-pencil, #FFD166);
          border: 1.5px solid #2B2927;
          border-radius: 10px;
          padding: .3rem .65rem;
          font-size: .88rem;
          font-weight: 700;
        }

        .tool-mini-btn, .eraser-btn {
          padding: .35rem .65rem;
          font-weight: 700;
          background: #FCFAF5;
          border: 1.5px solid #2B2927;
          border-radius: 10px;
          cursor: pointer;
        }

        .tool-mini-btn:disabled {
          opacity: .4;
          cursor: not-allowed;
        }

        .draw-stage {
          position: relative;
          width: 100%;
          aspect-ratio: 4 / 3;
          background: #FFFFFF;
          background-image: radial-gradient(#EAE5DC 1px, transparent 1px);
          background-size: 18px 18px;
          border: 2px solid #2B2927;
          border-radius: 18px;
          box-shadow: 4px 5px 0 #2B2927;
          overflow: hidden;
        }

        .draw-canvas {
          width: 100%;
          height: 100%;
          display: block;
          cursor: crosshair;
          touch-action: none;
        }

        .draw-placeholder-hint, .draw-submitting-overlay {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          pointer-events: none;
        }

        .draw-placeholder-hint {
          color: #B5AEA4;
          font-size: 1.05rem;
        }

        .draw-submitting-overlay {
          background: rgba(250,248,245,.88);
          z-index: 5;
        }

        .draw-toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: .75rem;
          padding: .7rem;
          background: #FCFAF5;
          border: 2px solid #2B2927;
          border-radius: 14px;
          box-shadow: 3px 3px 0 #2B2927;
        }

        .color-swatch {
          width: 26px;
          height: 26px;
          border-radius: 50%;
          border: 2px solid #2B2927;
          cursor: pointer;
        }

        .color-swatch.is-selected {
          transform: scale(1.18);
          box-shadow: 0 0 0 2px #FCFAF5, 0 0 0 4px #2B2927;
        }

        .eraser-btn.is-selected {
          background: #FFD166;
        }

        .size-btn {
          width: 32px;
          height: 32px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          border: 1.5px solid transparent;
          border-radius: 50%;
          cursor: pointer;
        }

        .size-btn.is-selected {
          background: #FFD166;
          border-color: #2B2927;
        }

        .size-dot {
          display: block;
          border-radius: 50%;
          background: #2B2927;
        }

        .draw-caption-input {
          flex: 1;
          min-width: 0;
          padding: .6rem .8rem;
          font-size: .95rem;
          border: 2px solid #2B2927;
          border-radius: 10px;
        }

        .draw-send-btn {
          padding: .6rem 1.15rem;
          font-size: 1rem;
          font-weight: 700;
          background: #2B2927;
          color: #FAF8F5;
          border: 2px solid #2B2927;
          border-radius: 14px;
          cursor: pointer;
        }

        .draw-send-btn:disabled {
          opacity: .45;
          cursor: not-allowed;
        }

        @media (max-width: 420px) {
          .draw-caption-input { flex-basis: 100%; }
          .draw-send-btn { width: 100%; }
        }
      `}</style>

      <form className="draw-shell" onSubmit={handleSubmit}>
        <div className="draw-header">
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "5rem",
              flexWrap: "wrap",
            }}
          >
            {onBack && (
              <button
                type="button"
                className="tool-mini-btn"
                onClick={onBack}
                disabled={isSubmitting}
              >
                ← Back
              </button>
            )}
          </div>
          <div className="draw-prompt-pill">
            {replyToDoodle
              ? `↩ Sketching back to ${replyToDoodle.author || "a stranger"}`
              : prompt
                ? `Prompt: ${prompt}`
                : "✏️ Freehand doodle"}
          </div>

          <div className="draw-history-actions">
            <button
              type="button"
              className="tool-mini-btn"
              onClick={handleUndo}
              disabled={!strokes.length || isSubmitting}
            >
              ↶ Undo
            </button>

            <button
              type="button"
              className="tool-mini-btn"
              onClick={handleRedo}
              disabled={!redoStack.length || isSubmitting}
            >
              ↷ Redo
            </button>

            <button
              type="button"
              className="tool-mini-btn"
              onClick={handleClear}
              disabled={!strokes.length || isSubmitting}
            >
              Clear
            </button>
          </div>
        </div>

        <div className="draw-stage">
          <canvas
            ref={canvasRef}
            className="draw-canvas"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishStroke}
            onPointerCancel={finishStroke}
          />

          {!strokes.length && !isSubmitting && (
            <div className="draw-placeholder-hint">Draw something here...</div>
          )}

          {isSubmitting && (
            <div className="draw-submitting-overlay">
              <Loading />
            </div>
          )}
        </div>

        <div className="draw-toolbar">
          <div className="swatch-row">
            {INK_COLORS.map((swatch) => {
              const selected = !isEraser && activeColor === swatch.value;

              return (
                <button
                  key={swatch.id}
                  type="button"
                  aria-label={swatch.label}
                  aria-pressed={selected}
                  className={`color-swatch ${selected ? "is-selected" : ""}`}
                  style={{ backgroundColor: swatch.value }}
                  onClick={() => {
                    setIsEraser(false);
                    setActiveColor(swatch.value);
                  }}
                  disabled={isSubmitting}
                />
              );
            })}

            <button
              type="button"
              aria-pressed={isEraser}
              className={`eraser-btn ${isEraser ? "is-selected" : ""}`}
              onClick={() => setIsEraser((prev) => !prev)}
              disabled={isSubmitting}
            >
              Eraser
            </button>
          </div>

          <div className="brush-row">
            {BRUSH_SIZES.map((brush) => {
              const selected = activeSize === brush.size;

              return (
                <button
                  key={brush.id}
                  type="button"
                  aria-label={brush.label}
                  aria-pressed={selected}
                  className={`size-btn ${selected ? "is-selected" : ""}`}
                  onClick={() => setActiveSize(brush.size)}
                  disabled={isSubmitting}
                >
                  <span
                    className="size-dot"
                    style={{
                      width: brush.size + 3,
                      height: brush.size + 3,
                    }}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <div className="draw-submit-row">
          <input
            type="text"
            maxLength={100}
            className="draw-caption-input"
            placeholder="Add a tiny note (optional)..."
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            disabled={isSubmitting}
          />

          <button
            type="submit"
            className="draw-send-btn"
            disabled={!strokes.length || isSubmitting}
          >
            Send doodle →
          </button>
        </div>
      </form>
    </>
  );
}
