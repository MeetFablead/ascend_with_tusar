export default function SacredEmblem({ size = 84 }) {
  return (
    <div
      className="emblem-wrap"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="emblem-svg"
      >
        <defs>
          <radialGradient id="goldGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F4B942" stopOpacity="0.35" />
            <stop offset="70%" stopColor="#C78D1C" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#09080F" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="goldStroke" x1="0" y1="0" x2="120" y2="120">
            <stop offset="0%" stopColor="#FFE18D" />
            <stop offset="50%" stopColor="#F4B942" />
            <stop offset="100%" stopColor="#B87A14" />
          </linearGradient>
        </defs>

        <circle cx="60" cy="60" r="56" fill="url(#goldGlow)" />
        <circle
          cx="60"
          cy="60"
          r="52"
          stroke="url(#goldStroke)"
          strokeWidth="1.4"
          strokeOpacity="0.8"
        />
        <circle
          cx="60"
          cy="60"
          r="45"
          stroke="url(#goldStroke)"
          strokeWidth="0.8"
          strokeDasharray="3 4"
          strokeOpacity="0.6"
        />

        {/* Sacred geometry diamond & lotus petals */}
        <polygon
          points="60,16 98,60 60,104 22,60"
          stroke="url(#goldStroke)"
          strokeWidth="1"
          strokeOpacity="0.45"
        />
        <polygon
          points="28,28 92,28 92,92 28,92"
          stroke="url(#goldStroke)"
          strokeWidth="0.8"
          strokeOpacity="0.28"
        />

        {/* Meditating silhouette + lotus base */}
        <circle cx="60" cy="43" r="6.5" fill="url(#goldStroke)" />
        <path
          d="M46 69C46 58.5 52 52 60 52C68 52 74 58.5 74 69H46Z"
          fill="url(#goldStroke)"
          fillOpacity="0.9"
        />
        <path
          d="M36 74C43 79 52 82 60 82C68 82 77 79 84 74C78 84 69 89 60 89C51 89 42 84 36 74Z"
          fill="url(#goldStroke)"
        />
        <path
          d="M44 77C49 73 55 71 60 71C65 71 71 73 76 77"
          stroke="#09080F"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
