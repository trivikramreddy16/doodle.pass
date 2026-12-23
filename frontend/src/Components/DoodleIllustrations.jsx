
const sketchStyle = {
  fill: "none",
  stroke: "#27272A",
  strokeWidth: 3,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export function CoffeeDoodle() {
  return (
    <svg viewBox="0 0 200 200" className="w-44 h-44"
      fill="none" xmlns="http://www.w3.org/2000/svg">

      <path d="M48 83 Q45 77 53 77 H137 Q145 78 140 87 L132 139 Q129 150 115 150 H75 Q62 150 59 138 Z"
        {...sketchStyle} />

      <path d="M139 91 Q174 79 166 117 Q163 137 135 132"
        {...sketchStyle} />

      <path d="M57 87 Q95 94 135 87"
        stroke="#B77945" strokeWidth="4" strokeLinecap="round" />

      <path d="M75 65 Q63 52 76 39 Q86 28 77 17"
        {...sketchStyle} />
      <path d="M102 65 Q91 51 103 39 Q114 27 104 16"
        {...sketchStyle} />
      <path d="M126 65 Q117 53 128 43"
        {...sketchStyle} />

      <path d="M42 154 Q95 169 153 154"
        {...sketchStyle} />

      <path d="M32 48 L36 57 L45 61 L36 65 L32 74 L28 65 L19 61 L28 57 Z"
        stroke="#D69B36" strokeWidth="2" fill="#FFD166" />

    </svg>
  );
}

export function PaperPlaneDoodle() {
  return (
    <svg viewBox="0 0 200 200" className="w-44 h-44"
      fill="none" xmlns="http://www.w3.org/2000/svg">

      <path d="M25 91 L176 25 L125 174 L94 111 Z"
        {...sketchStyle} />

      <path d="M25 91 L94 111 L176 25"
        {...sketchStyle} />

      <path d="M94 111 L111 139"
        {...sketchStyle} />

      <path d="M30 145 Q55 175 91 166 Q119 158 143 180"
        stroke="#D69B36"
        strokeWidth="2.5"
        strokeDasharray="5 7"
        strokeLinecap="round"
        fill="none"
      />

      <path d="M151 77 L155 86 L164 90 L155 94 L151 103 L147 94 L138 90 L147 86 Z"
        fill="#FFD166" stroke="#27272A" strokeWidth="2" />

      <path d="M48 39 L51 46 L58 49 L51 52 L48 59 L45 52 L38 49 L45 46 Z"
        fill="#FFD166" stroke="#27272A" strokeWidth="2" />

    </svg>
  );
}

export function SunshineDoodle() {
  return (
    <svg viewBox="0 0 200 200" className="w-44 h-44"
      fill="none" xmlns="http://www.w3.org/2000/svg">

      <g {...sketchStyle}>
        <path d="M100 19 L100 39" />
        <path d="M100 161 L100 181" />
        <path d="M19 100 L39 100" />
        <path d="M161 100 L181 100" />
        <path d="M42 42 L57 57" />
        <path d="M143 143 L158 158" />
        <path d="M42 158 L57 143" />
        <path d="M143 57 L158 42" />
      </g>

      <circle cx="100" cy="100" r="59"
        fill="#FFD166"
        stroke="#27272A"
        strokeWidth="3"
      />

      <circle cx="80" cy="94" r="3.5" fill="#27272A" />
      <circle cx="120" cy="94" r="3.5" fill="#27272A" />

      <path d="M80 115 Q100 135 120 115"
        stroke="#27272A"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />

      <circle cx="69" cy="108" r="7" fill="#F4A7A0" />
      <circle cx="131" cy="108" r="7" fill="#F4A7A0" />

    </svg>
  );
}
