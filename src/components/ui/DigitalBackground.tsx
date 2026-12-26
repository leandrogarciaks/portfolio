import "./DigitalBackground.css";

export const DigitalBackground = () => {
  return (
    <div className="digital-background" aria-hidden="true">
      <div className="digital-background__topline" />
      <div className="digital-background__dots digital-background__dots--top-right" />
      <div className="digital-background__dots digital-background__dots--bottom-left" />

      <svg
        className="digital-background__circuit digital-background__circuit--top-left"
        viewBox="0 0 620 140"
        fill="none"
      >
        <defs>
          <linearGradient
            id="digital-circuit-top-left"
            x1="0"
            y1="0"
            x2="620"
            y2="0"
            gradientUnits="userSpaceOnUse"
          >
            <stop
              offset="0"
              stopColor="var(--color-muted-dark)"
              stopOpacity="0.4"
            />
            <stop
              offset="0.5"
              stopColor="var(--color-muted-dark)"
              stopOpacity="0.28"
            />
            <stop
              offset="1"
              stopColor="var(--color-muted-dark)"
              stopOpacity="0"
            />
          </linearGradient>
        </defs>
        <path
          d="M 0 32 H 112 L 180 100 H 560"
          stroke="url(#digital-circuit-top-left)"
          strokeWidth="1"
        />
        <rect
          className="digital-background__node"
          x="176"
          y="96"
          width="8"
          height="8"
          fill="var(--color-lime)"
        />
      </svg>

      <svg
        className="digital-background__circuit digital-background__circuit--bottom-right"
        viewBox="0 0 560 180"
        fill="none"
      >
        <defs>
          <linearGradient
            id="digital-circuit-bottom-right"
            x1="0"
            y1="0"
            x2="560"
            y2="0"
            gradientUnits="userSpaceOnUse"
          >
            <stop
              offset="0"
              stopColor="var(--color-muted-dark)"
              stopOpacity="0"
            />
            <stop
              offset="0.35"
              stopColor="var(--color-muted-dark)"
              stopOpacity="0.26"
            />
            <stop
              offset="1"
              stopColor="var(--color-muted-dark)"
              stopOpacity="0.4"
            />
          </linearGradient>
        </defs>
        <path
          d="M 170 140 H 420 L 478 82 H 560"
          stroke="url(#digital-circuit-bottom-right)"
          strokeWidth="1"
        />
        <rect
          className="digital-background__node"
          x="416"
          y="136"
          width="8"
          height="8"
          fill="var(--color-lime)"
        />
      </svg>

      <svg
        className="digital-background__bracket"
        viewBox="0 0 48 48"
        fill="none"
      >
        <path
          className="digital-background__bracket-path"
          d="M 2 4 H 38 Q 46 4 46 12 V 46"
          stroke="var(--color-lime)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};
