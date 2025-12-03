interface NotFoundIllustrationProps {
  darkMode?: boolean;
}

export function NotFoundIllustration({ darkMode = false }: NotFoundIllustrationProps) {
  const primaryColor = darkMode ? "#64748B" : "#9CA3AF";
  const secondaryColor = darkMode ? "#475569" : "#D1D5DB";
  const accentColor = darkMode ? "#3B82F6" : "#3B82F6";
  const bgColor = darkMode ? "#1E293B" : "#F9FAFB";

  return (
    <svg
      width="400"
      height="300"
      viewBox="0 0 400 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full max-w-md mx-auto"
    >
      {/* Background Circle */}
      <circle
        cx="200"
        cy="150"
        r="100"
        fill={bgColor}
        className="transition-colors duration-300"
      />

      {/* Search Icon - Large */}
      <g transform="translate(200, 150)">
        {/* Magnifying Glass */}
        <circle
          cx="-20"
          cy="-20"
          r="35"
          fill="none"
          stroke={primaryColor}
          strokeWidth="3"
          strokeLinecap="round"
          className="transition-colors duration-300"
        />
        <line
          x1="5"
          y1="5"
          x2="25"
          y2="25"
          stroke={primaryColor}
          strokeWidth="3"
          strokeLinecap="round"
          className="transition-colors duration-300"
        />

        {/* Small Property Icons Around */}
        {/* Building 1 */}
        <rect
          x="-80"
          y="30"
          width="20"
          height="30"
          fill={secondaryColor}
          opacity="0.4"
          rx="2"
          className="transition-colors duration-300"
        />
        <rect
          x="-77"
          y="35"
          width="5"
          height="5"
          fill={secondaryColor}
          opacity="0.6"
          className="transition-colors duration-300"
        />
        <rect
          x="-71"
          y="35"
          width="5"
          height="5"
          fill={secondaryColor}
          opacity="0.6"
          className="transition-colors duration-300"
        />
        <rect
          x="-77"
          y="45"
          width="5"
          height="5"
          fill={secondaryColor}
          opacity="0.6"
          className="transition-colors duration-300"
        />
        <rect
          x="-71"
          y="45"
          width="5"
          height="5"
          fill={secondaryColor}
          opacity="0.6"
          className="transition-colors duration-300"
        />

        {/* Building 2 */}
        <rect
          x="60"
          y="20"
          width="20"
          height="40"
          fill={secondaryColor}
          opacity="0.4"
          rx="2"
          className="transition-colors duration-300"
        />
        <rect
          x="63"
          y="25"
          width="5"
          height="5"
          fill={secondaryColor}
          opacity="0.6"
          className="transition-colors duration-300"
        />
        <rect
          x="70"
          y="25"
          width="5"
          height="5"
          fill={secondaryColor}
          opacity="0.6"
          className="transition-colors duration-300"
        />
        <rect
          x="63"
          y="35"
          width="5"
          height="5"
          fill={secondaryColor}
          opacity="0.6"
          className="transition-colors duration-300"
        />
        <rect
          x="70"
          y="35"
          width="5"
          height="5"
          fill={secondaryColor}
          opacity="0.6"
          className="transition-colors duration-300"
        />

        {/* House Icon */}
        <polygon
          points="-100,-50 -85,-40 -70,-50"
          fill={secondaryColor}
          opacity="0.4"
          className="transition-colors duration-300"
        />
        <rect
          x="-95"
          y="-50"
          width="20"
          height="20"
          fill={secondaryColor}
          opacity="0.4"
          rx="1"
          className="transition-colors duration-300"
        />
        <rect
          x="-89"
          y="-40"
          width="6"
          height="10"
          fill={secondaryColor}
          opacity="0.6"
          className="transition-colors duration-300"
        />

        {/* Question Mark */}
        <circle
          cx="90"
          cy="-50"
          r="15"
          fill="none"
          stroke={accentColor}
          strokeWidth="2.5"
          opacity="0.6"
          className="transition-colors duration-300"
        />
        <path
          d="M 85 -55 Q 85 -60 90 -60 Q 95 -60 95 -55"
          stroke={accentColor}
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          opacity="0.6"
          className="transition-colors duration-300"
        />
        <circle
          cx="90"
          cy="-45"
          r="1.5"
          fill={accentColor}
          opacity="0.6"
          className="transition-colors duration-300"
        />
      </g>

      {/* Floating Elements */}
      <circle
        cx="80"
        cy="80"
        r="3"
        fill={accentColor}
        opacity="0.3"
        className="transition-colors duration-300"
      >
        <animate
          attributeName="cy"
          values="80;75;80"
          dur="3s"
          repeatCount="indefinite"
        />
      </circle>
      <circle
        cx="320"
        cy="220"
        r="3"
        fill={accentColor}
        opacity="0.3"
        className="transition-colors duration-300"
      >
        <animate
          attributeName="cy"
          values="220;225;220"
          dur="2.5s"
          repeatCount="indefinite"
        />
      </circle>
      <circle
        cx="100"
        cy="240"
        r="2.5"
        fill={accentColor}
        opacity="0.2"
        className="transition-colors duration-300"
      >
        <animate
          attributeName="cy"
          values="240;235;240"
          dur="3.5s"
          repeatCount="indefinite"
        />
      </circle>
    </svg>
  );
}

