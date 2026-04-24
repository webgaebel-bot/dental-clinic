import { Sparkles } from "lucide-react";

/**
 * Global, fixed, site-wide animated background.
 * Dental-themed: drifting tooth icons, sparkle bubbles, soft mint blobs.
 * Sits behind ALL content (z = -10), pointer-events none.
 */
const ToothIcon = ({ className = "", style }: { className?: string; style?: React.CSSProperties }) => (
  <svg viewBox="0 0 64 64" className={className} style={style} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path
      d="M32 6c-7 0-11 3-15 3S8 7 8 14c0 8 3 12 5 19 2 6 2 18 7 23 3 3 6-1 7-7 1-5 2-12 5-12s4 7 5 12c1 6 4 10 7 7 5-5 5-17 7-23 2-7 5-11 5-19 0-7-5-5-9-5s-8-3-15-3Z"
      fill="hsl(var(--primary) / 0.12)"
      stroke="hsl(var(--primary) / 0.35)"
      strokeWidth="1.5"
    />
  </svg>
);

const SiteBackground = () => {
  // Distributed dental icons across the viewport
  const teeth = [
    { top: "8%", left: "6%", size: 56, delay: 0, dur: 14 },
    { top: "22%", left: "82%", size: 72, delay: -3, dur: 18 },
    { top: "55%", left: "4%", size: 64, delay: -6, dur: 16 },
    { top: "70%", left: "88%", size: 48, delay: -2, dur: 20 },
    { top: "40%", left: "48%", size: 40, delay: -8, dur: 22 },
    { top: "85%", left: "30%", size: 60, delay: -4, dur: 17 },
    { top: "15%", left: "45%", size: 36, delay: -10, dur: 19 },
  ];

  const sparkles = [
    { top: "12%", left: "25%", delay: 0 },
    { top: "30%", left: "70%", delay: -1.5 },
    { top: "60%", left: "20%", delay: -3 },
    { top: "75%", left: "65%", delay: -2 },
    { top: "45%", left: "90%", delay: -4 },
    { top: "20%", left: "55%", delay: -5 },
  ];

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none"
    >
      {/* Animated gradient wash */}
      <div
        className="absolute inset-0 opacity-60 animate-gradient-shift"
        style={{
          background:
            "linear-gradient(120deg, hsl(var(--background)), hsl(var(--hero-bg)), hsl(var(--soft-blue)), hsl(var(--accent) / 0.6), hsl(var(--background)))",
          backgroundSize: "400% 400%",
        }}
      />

      {/* Subtle dotted mesh */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "radial-gradient(hsl(var(--primary)) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Floating mint blobs */}
      <div className="absolute -top-32 -left-32 size-[34rem] rounded-full bg-primary/15 blur-3xl animate-blob" />
      <div className="absolute top-1/3 -right-40 size-[38rem] rounded-full bg-primary-glow/15 blur-3xl animate-blob-slow" />
      <div className="absolute -bottom-40 left-1/4 size-[32rem] rounded-full bg-accent/30 blur-3xl animate-blob" style={{ animationDelay: "-7s" }} />

      {/* Floating tooth icons */}
      {teeth.map((t, i) => (
        <div
          key={`tooth-${i}`}
          className="absolute animate-float"
          style={{
            top: t.top,
            left: t.left,
            animationDelay: `${t.delay}s`,
            animationDuration: `${t.dur}s`,
          }}
        >
          <ToothIcon className="opacity-60" style={{ width: t.size, height: t.size }} />
        </div>
      ))}

      {/* Sparkles for "clean / shine" feel */}
      {sparkles.map((s, i) => (
        <div
          key={`spark-${i}`}
          className="absolute animate-pulse-ring"
          style={{ top: s.top, left: s.left, animationDelay: `${s.delay}s` }}
        >
          <Sparkles className="size-5 text-primary/50" />
        </div>
      ))}

      {/* Rising bubbles (toothpaste-foam vibe) */}
      {[...Array(10)].map((_, i) => {
        const left = (i * 11 + 5) % 100;
        const size = 10 + (i % 5) * 6;
        const delay = -(i * 1.6);
        const duration = 16 + (i % 4) * 3;
        return (
          <div
            key={`bub-${i}`}
            className="absolute bottom-0 rounded-full bg-primary-glow/20 blur-sm animate-bubble-rise"
            style={{
              left: `${left}%`,
              width: size,
              height: size,
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`,
            }}
          />
        );
      })}

      {/* Pulse rings */}
      <div className="absolute top-24 right-1/3 size-32 rounded-full border-2 border-primary/20 animate-pulse-ring" />
      <div className="absolute bottom-32 left-1/4 size-40 rounded-full border-2 border-primary-glow/20 animate-pulse-ring" style={{ animationDelay: "-2.5s" }} />
    </div>
  );
};

export default SiteBackground;
