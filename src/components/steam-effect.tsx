export default function SteamEffect() {
  return (
    <div
      className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 steam-container"
      aria-hidden
    >
      <svg
        width="60"
        height="80"
        viewBox="0 0 60 80"
        fill="none"
        className="overflow-visible"
      >
        <path
          d="M0 50 Q20 30 10 10 Q5 -5 15 -20"
          stroke="#D97706"
          strokeWidth="2"
          strokeLinecap="round"
          className="steam-path"
          style={{ opacity: 0.15, animationDelay: "0s" }}
        />
        <path
          d="M0 60 Q-15 40 -5 20 Q5 5 -10 -10"
          stroke="#D97706"
          strokeWidth="2"
          strokeLinecap="round"
          className="steam-path"
          style={{ opacity: 0.12, animationDelay: "0.8s" }}
        />
        <path
          d="M0 45 Q25 35 15 15 Q10 0 20 -15"
          stroke="#D97706"
          strokeWidth="2"
          strokeLinecap="round"
          className="steam-path"
          style={{ opacity: 0.1, animationDelay: "1.6s" }}
        />
        <path
          d="M0 55 Q-20 45 -10 25 Q-5 10 -15 -5"
          stroke="#D97706"
          strokeWidth="2"
          strokeLinecap="round"
          className="steam-path"
          style={{ opacity: 0.08, animationDelay: "2.4s" }}
        />
      </svg>
      <style>{`
        .steam-path {
          animation: steamRise 4s ease-in-out infinite;
        }
        @keyframes steamRise {
          0% { opacity: 0; transform: translateY(0); }
          20% { opacity: 0.4; }
          60% { opacity: 0.2; }
          100% { opacity: 0; transform: translateY(-30px); }
        }
      `}</style>
    </div>
  );
}
