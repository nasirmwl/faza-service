type PlumbingLoaderProps = {
  label?: string;
  className?: string;
  theme?: "dark" | "light";
};

export function PlumbingLoader({
  label = "Getting things flowing...",
  className = "",
  theme = "dark",
}: PlumbingLoaderProps) {
  const isDark = theme === "dark";

  return (
    <div
      className={`flex flex-col items-center justify-center gap-8 ${className}`}
      role="status"
      aria-live="polite"
      aria-label={label}
    >
      <div className="relative">
        <div className="loader-glow absolute inset-0 scale-150 rounded-full bg-blue/20 blur-3xl" />

        <svg
          viewBox="0 0 220 260"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="loader-faucet relative h-[220px] w-[220px]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="pipeGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#57aef4" />
              <stop offset="100%" stopColor="#1a386a" />
            </linearGradient>
            <linearGradient id="waterGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e9f4ff" />
              <stop offset="100%" stopColor="#57aef4" />
            </linearGradient>
          </defs>

          <rect x="98" y="18" width="24" height="56" rx="12" fill="url(#pipeGradient)" />
          <rect
            x="102"
            y="18"
            width="16"
            height="56"
            rx="8"
            className="loader-pipe-fill"
            fill="url(#waterGradient)"
          />

          <rect x="72" y="68" width="76" height="34" rx="17" fill="#ffffff" />
          <rect x="78" y="74" width="64" height="22" rx="11" fill="#e9f4ff" />

          <g className="loader-handle">
            <rect x="148" y="58" width="10" height="34" rx="5" fill="#ffce51" />
            <circle cx="153" cy="52" r="12" fill="#ffce51" stroke="#ffffff" strokeWidth="3" />
          </g>

          <path
            d="M92 102H128C136 102 142 108 142 116V132C142 140 136 146 128 146H112"
            stroke="#ffffff"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M112 146V168"
            stroke="#ffffff"
            strokeWidth="10"
            strokeLinecap="round"
          />

          <path
            d="M96 168H128C134 168 138 172 138 178V184C138 190 134 194 128 194H96C90 194 86 190 86 184V178C86 172 90 168 96 168Z"
            fill="#ffffff"
          />

          <path
            d="M112 194V204"
            stroke="#57aef4"
            strokeWidth="4"
            strokeLinecap="round"
            className="loader-stream"
          />

          <circle cx="112" cy="214" r="5" fill="#57aef4" className="loader-drop loader-drop-1" />
          <circle cx="108" cy="228" r="4" fill="#57aef4" className="loader-drop loader-drop-2" />
          <circle cx="116" cy="240" r="3.5" fill="#57aef4" className="loader-drop loader-drop-3" />

          <ellipse
            cx="112"
            cy="248"
            rx="18"
            ry="5"
            fill="#57aef4"
            opacity="0.35"
            className="loader-ripple"
          />
          <ellipse
            cx="112"
            cy="248"
            rx="28"
            ry="7"
            fill="none"
            stroke="#57aef4"
            strokeWidth="2"
            opacity="0.25"
            className="loader-ripple loader-ripple-delay"
          />
        </svg>
      </div>

      <div className="text-center">
        <p
          className={`text-xl font-bold tracking-tight md:text-2xl ${
            isDark ? "text-white" : "text-navy"
          }`}
        >
          Faza Service
        </p>
        <p
          className={`mt-2 text-sm font-medium md:text-base ${
            isDark ? "text-white/70" : "text-muted"
          }`}
        >
          {label}
        </p>
        <div
          className={`loader-progress-track mt-5 h-1.5 w-44 overflow-hidden rounded-full ${
            isDark ? "bg-white/15" : "bg-line"
          }`}
        >
          <div className="loader-progress-bar h-full rounded-full bg-accent" />
        </div>
      </div>
    </div>
  );
}
