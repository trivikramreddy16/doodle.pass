
export default function Footer({
  onOpenRules, // Optional handler to open a rules modal/drawer
  rulesHref = "#rules", // Fallback href if using routing/anchors
  creditText = "Sketch & Pass",
}) {
  const handleRulesClick = (e) => {
    if (onOpenRules) {
      e.preventDefault();
      onOpenRules();
    }
  };

  return (
    <>
      <style>{`
        .quiet-footer {
          width: 100%;
          padding: 0.85rem 1rem;
          margin-top: auto;
          text-align: center;
          font-family: 'Comic Sans MS', 'Chalkboard SE', 'Patrick Hand', cursive, sans-serif;
          font-size: 0.78rem;
          color: #8c857b;
          letter-spacing: 0.02em;
          user-select: none;
          opacity: 0.85;
          transition: opacity 0.2s ease;
        }

        .quiet-footer:hover {
          opacity: 1;
        }

        .quiet-footer-link {
          color: #6b655d;
          text-decoration: none;
          border-bottom: 1px dashed #b5aea4;
          padding-bottom: 1px;
          transition: color 0.15s ease, border-color 0.15s ease;
        }

        .quiet-footer-link:hover {
          color: #2b2927;
          border-bottom-style: solid;
          border-bottom-color: #2b2927;
        }

        .quiet-footer-dot {
          margin: 0 0.5rem;
          color: #c4bdb3;
        }
      `}</style>

      <footer className="quiet-footer">
        <span>{creditText}</span>
        <span className="quiet-footer-dot" aria-hidden="true">•</span>
        <a
          href={rulesHref}
          onClick={handleRulesClick}
          className="quiet-footer-link"
        >
          Doodle rules &amp; guidelines
        </a>
      </footer>
    </>
  );
}
