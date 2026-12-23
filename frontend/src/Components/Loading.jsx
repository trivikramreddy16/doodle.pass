const STATUS_MESSAGES = {
  fetching: "Digging through the doodle pile...",
  submitting: "Pinning your masterpiece to the board...",
  default: "Warming up the pencils...",
};

export default function Loading({
  mode = "fetching", // 'fetching' | 'submitting'
  customText,
  fullCard = true,
}) {
  const message =
    customText || STATUS_MESSAGES[mode] || STATUS_MESSAGES.default;

  return (
    <div
      style={fullCard ? styles.paperCard : styles.inlineWrapper}
      role="status"
      aria-live="polite"
    >
      <style>
        {`
          @keyframes drawLoop {
            0% {
              stroke-dashoffset: 280;
            }
            50% {
              stroke-dashoffset: 0;
            }
            100% {
              stroke-dashoffset: -280;
            }
          }

          @keyframes sketchyWobble {
            0%, 100% { transform: rotate(-1.5deg) scale(1); }
            25% { transform: rotate(1deg) scale(1.02); }
            50% { transform: rotate(-0.5deg) scale(0.99); }
            75% { transform: rotate(1.5deg) scale(1.01); }
          }

          .doodle-spinner-path {
            stroke-dasharray: 280;
            stroke-dashoffset: 280;
            animation: drawLoop 2.2s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
          }

          .doodle-wobble-box {
            animation: sketchyWobble 1.6s ease-in-out infinite;
          }
        `}
      </style>

      {/* Hand-drawn SVG Spiral / Scribble */}
      <div className="doodle-wobble-box" style={styles.svgContainer}>
        <svg
          width="68"
          height="68"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://w3.org"
          aria-hidden="true"
        >
          {/* Faint pencil guide circle */}
          <path
            d="M50 14C29 13 13 31 15 52C17 73 34 87 54 85C74 83 88 66 85 46C82 27 65 14 48 16"
            stroke="#e2ddd5"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray="6 6"
          />
          {/* Animated ink scribble */}
          <path
            className="doodle-spinner-path"
            d="M51 15C31 14 14 30 15 51C16 71 33 86 53 85C73 84 87 67 85 47C83 28 66 15 47 17C32 19 23 33 25 49C27 64 40 74 55 72C68 70 76 58 74 45C72 34 61 27 50 29"
            stroke="#2b2b2b"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Caption */}
      <p style={styles.caption}>{message}</p>
    </div>
  );
}

const styles = {
  paperCard: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "280px",
    width: "100%",
    maxWidth: "420px",
    margin: "1.5rem auto",
    padding: "2rem",
    backgroundColor: "#fdfbf7", // Warm sketchbook paper tone
    backgroundImage: "radial-gradient(#dcd6cb 1px, transparent 1px)",
    backgroundSize: "18px 18px", // Subtle dot-grid texture
    border: "2.5px solid #2b2b2b",
    // Organic, slightly uneven hand-cut paper corners
    borderRadius: "255px 15px 225px 15px / 15px 225px 15px 255px",
    boxShadow: "4px 5px 0px #2b2b2b",
    boxSizing: "border-box",
  },
  inlineWrapper: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "1.25rem",
  },
  svgContainer: {
    marginBottom: "0.85rem",
  },
  caption: {
    margin: 0,
    fontFamily:
      '"Comic Sans MS", "Chalkboard SE", "Patrick Hand", cursive, sans-serif',
    fontSize: "1.05rem",
    color: "#2b2b2b",
    letterSpacing: "0.3px",
    textAlign: "center",
  },
};
