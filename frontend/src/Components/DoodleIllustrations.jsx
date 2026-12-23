const sketchStyle = {
  fill: "none",
  stroke: "#27272A",
  strokeWidth: 3,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export function CoffeeDoodle() {
  return (
    <svg
      viewBox="0 0 200 200"
      className="w-44 h-44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M48 83 Q45 77 53 77 H137 Q145 78 140 87 L132 139 Q129 150 115 150 H75 Q62 150 59 138 Z"
        {...sketchStyle}
      />

      <path d="M139 91 Q174 79 166 117 Q163 137 135 132" {...sketchStyle} />

      <path
        d="M57 87 Q95 94 135 87"
        stroke="#B77945"
        strokeWidth="4"
        strokeLinecap="round"
      />

      <path d="M75 65 Q63 52 76 39 Q86 28 77 17" {...sketchStyle} />
      <path d="M102 65 Q91 51 103 39 Q114 27 104 16" {...sketchStyle} />
      <path d="M126 65 Q117 53 128 43" {...sketchStyle} />

      <path d="M42 154 Q95 169 153 154" {...sketchStyle} />

      <path
        d="M32 48 L36 57 L45 61 L36 65 L32 74 L28 65 L19 61 L28 57 Z"
        stroke="#D69B36"
        strokeWidth="2"
        fill="#FFD166"
      />
    </svg>
  );
}

export function PaperPlaneDoodle() {
  return (
    <svg
      viewBox="0 0 200 200"
      className="w-44 h-44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M25 91 L176 25 L125 174 L94 111 Z" {...sketchStyle} />

      <path d="M25 91 L94 111 L176 25" {...sketchStyle} />

      <path d="M94 111 L111 139" {...sketchStyle} />

      <path
        d="M30 145 Q55 175 91 166 Q119 158 143 180"
        stroke="#D69B36"
        strokeWidth="2.5"
        strokeDasharray="5 7"
        strokeLinecap="round"
        fill="none"
      />

      <path
        d="M151 77 L155 86 L164 90 L155 94 L151 103 L147 94 L138 90 L147 86 Z"
        fill="#FFD166"
        stroke="#27272A"
        strokeWidth="2"
      />

      <path
        d="M48 39 L51 46 L58 49 L51 52 L48 59 L45 52 L38 49 L45 46 Z"
        fill="#FFD166"
        stroke="#27272A"
        strokeWidth="2"
      />
    </svg>
  );
}

export function SunshineDoodle() {
  return (
    <svg
      viewBox="0 0 200 200"
      className="w-44 h-44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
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

      <circle
        cx="100"
        cy="100"
        r="59"
        fill="#FFD166"
        stroke="#27272A"
        strokeWidth="3"
      />

      <circle cx="80" cy="94" r="3.5" fill="#27272A" />
      <circle cx="120" cy="94" r="3.5" fill="#27272A" />

      <path
        d="M80 115 Q100 135 120 115"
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
export function FlowerDoodle() {
  return (
    <svg
  viewBox="0 0 200 200"
  className="w-44 h-44"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
>
      <g stroke="#27272A" strokeWidth="3" strokeLinecap="round">
        <path d="M100 88 Q96 125 105 170" />
        <path d="M102 139 Q72 112 62 137 Q76 158 102 145" />
        <path d="M102 151 Q129 122 143 143 Q132 163 102 157" />
        <path d="M100 48 Q77 24 68 48 Q64 68 91 76" fill="#F4A7A0" />
        <path d="M100 48 Q122 20 136 43 Q143 63 112 77" fill="#FFD166" />
        <path d="M100 48 Q80 65 87 83 Q101 99 113 78" fill="#F4A7A0" />
        <path d="M100 48 Q120 65 113 83 Q100 99 87 78" fill="#FFD166" />
        <path d="M100 48 Q91 18 105 17 Q122 23 111 48" fill="#F4A7A0" />
      </g>
      <circle
        cx="100"
        cy="56"
        r="13"
        fill="#D69B36"
        stroke="#27272A"
        strokeWidth="2.5"
      />
    </svg>
  );
}

export function PlantDoodle() {
  return (
    <svg
  viewBox="0 0 200 200"
  className="w-44 h-44"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
>
      <g
        stroke="#27272A"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M100 127 Q98 90 100 50" />
        <path d="M99 90 Q66 83 62 53 Q89 51 99 90" fill="#A8C5A0" />
        <path d="M101 77 Q128 37 150 49 Q144 77 101 77" fill="#A8C5A0" />
        <path d="M99 109 Q72 88 55 103 Q70 130 99 109" fill="#B7D0A8" />
        <path d="M101 98 Q126 73 145 91 Q130 116 101 98" fill="#B7D0A8" />
        <path
          d="M63 119 L137 119 L128 176 Q126 182 118 182 H82 Q73 182 72 175 Z"
          fill="#D69B78"
        />
        <path d="M60 119 Q100 126 140 119" fill="#E8B18B" />
        <path d="M80 143 Q90 148 96 143" stroke="#F6D2B7" />
      </g>
    </svg>
  );
}

export function ButterflyDoodle() {
  return (
    <svg
  viewBox="0 0 200 200"
  className="w-44 h-44"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
>
      <g
        stroke="#27272A"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M98 92 Q67 29 37 53 Q17 79 88 112" fill="#F4A7A0" />
        <path d="M102 92 Q133 29 163 53 Q183 79 112 112" fill="#FFD166" />
        <path d="M88 108 Q39 103 48 147 Q60 177 97 119" fill="#B7D0A8" />
        <path d="M112 108 Q161 103 152 147 Q140 177 103 119" fill="#F4A7A0" />
        <path d="M100 82 Q91 110 100 139 Q109 110 100 82" fill="#D69B78" />
        <path d="M97 84 Q82 54 72 51" />
        <path d="M103 84 Q118 54 128 51" />
      </g>
      <circle cx="69" cy="83" r="5" fill="#FFD166" />
      <circle cx="131" cy="83" r="5" fill="#F4A7A0" />
    </svg>
  );
}

export function MushroomDoodle() {
  return (
    <svg
  viewBox="0 0 200 200"
  className="w-44 h-44"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
>
      <g
        stroke="#27272A"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M85 105 Q82 135 77 164 Q100 173 123 164 L115 105"
          fill="#F3D6B8"
        />
        <path
          d="M35 104 Q37 54 100 38 Q164 54 166 104
          Q150 116 100 113 Q52 116 35 104Z"
          fill="#D98772"
        />
        <path d="M37 105 Q100 122 164 105" fill="#F3D6B8" />
        <path d="M69 77 Q75 69 83 77" />
        <path d="M115 61 Q122 54 129 62" />
        <path d="M99 91 Q107 84 114 92" />
        <path d="M92 138 Q100 142 108 138" />
      </g>
      <circle cx="90" cy="151" r="3" fill="#27272A" />
      <circle cx="112" cy="151" r="3" fill="#27272A" />
    </svg>
  );
}

export function MoonDoodle() {
  return (
    <svg
  viewBox="0 0 200 200"
  className="w-44 h-44"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
>
      <path
        d="M126 28 Q70 38 69 99 Q69 156 123 169
        Q78 180 48 143 Q15 100 46 57 Q78 20 126 28Z"
        fill="#FFD166"
        stroke="#27272A"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <g fill="#FFD166" stroke="#27272A" strokeWidth="2">
        <path d="M151 42 L157 55 L170 61 L157 67 L151 80 L145 67 L132 61 L145 55Z" />
        <path d="M42 28 L46 37 L55 41 L46 45 L42 54 L38 45 L29 41 L38 37Z" />
        <path d="M151 130 L155 138 L163 142 L155 146 L151 154 L147 146 L139 142 L147 138Z" />
      </g>
      <circle cx="118" cy="91" r="3" fill="#27272A" />
      <path
        d="M116 108 Q125 117 135 108"
        stroke="#27272A"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function WateringCanDoodle() {
  return (
    <svg
  viewBox="0 0 200 200"
  className="w-44 h-44"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
>
      <g
        stroke="#27272A"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M49 94 Q49 85 60 85 H119 Q130 85 130 96
          L125 151 Q123 160 113 160 H69 Q58 160 56 150Z"
          fill="#A8C5A0"
        />
        <path d="M130 103 Q165 93 170 115 L135 135" fill="#A8C5A0" />
        <path d="M69 86 Q68 52 93 52 Q118 52 118 86" fill="none" />
        <path d="M170 115 L181 108" />
        <path d="M177 98 L183 93" />
        <path d="M185 116 L192 114" />
        <path d="M69 117 Q91 126 117 117" stroke="#E6F0DF" />
      </g>
      <circle cx="86" cy="143" r="3" fill="#27272A" />
      <circle cx="106" cy="143" r="3" fill="#27272A" />
    </svg>
  );
}
