import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const COLOR_THEMES = [
  {
    key: "violet",
    label: "Violet",
    from: "#7c3aed",
    to: "#db2777",
    hand: "#a78bfa",
    glow: "rgba(124,58,237,0.55)",
    dot: "#7c3aed",
    accent: "#e9d5ff",
  },
  {
    key: "cyan",
    label: "Cyan",
    from: "#0891b2",
    to: "#6366f1",
    hand: "#67e8f9",
    glow: "rgba(8,145,178,0.55)",
    dot: "#0891b2",
    accent: "#cffafe",
  },
  {
    key: "rose",
    label: "Rose",
    from: "#e11d48",
    to: "#f97316",
    hand: "#fda4af",
    glow: "rgba(225,29,72,0.55)",
    dot: "#e11d48",
    accent: "#ffe4e6",
  },
  {
    key: "emerald",
    label: "Emerald",
    from: "#059669",
    to: "#0891b2",
    hand: "#6ee7b7",
    glow: "rgba(5,150,105,0.55)",
    dot: "#059669",
    accent: "#d1fae5",
  },
  {
    key: "amber",
    label: "Amber",
    from: "#d97706",
    to: "#dc2626",
    hand: "#fcd34d",
    glow: "rgba(217,119,6,0.55)",
    dot: "#d97706",
    accent: "#fef3c7",
  },
];

function DigitalClock({ now, theme }: { now: Date; theme: typeof COLOR_THEMES[number] }) {
  const h = (now.getHours() % 12 || 12).toString().padStart(2, "0");
  const m = now.getMinutes().toString().padStart(2, "0");
  const s = now.getSeconds().toString().padStart(2, "0");
  const ampm = now.getHours() >= 12 ? "PM" : "AM";
  const dayName = now.toLocaleDateString("en-US", { weekday: "long" });
  const dateStr = now.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

  return (
    <div className="relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 50% 0%, ${theme.glow} 0%, transparent 65%)`,
        }}
      />
      <div className="relative px-1">
        {/* Big time */}
        <div className="flex items-end gap-1.5 leading-none">
          <span
            className="font-mono font-black tracking-tight"
            style={{
              fontSize: "3.6rem",
              background: `linear-gradient(135deg, ${theme.accent} 0%, ${theme.hand} 40%, ${theme.from} 100%)`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              textShadow: "none",
              lineHeight: 1,
            }}
          >
            {h}:{m}
          </span>
          <div className="flex flex-col items-start gap-0.5 pb-2">
            <span
              className="text-xs font-bold tracking-widest uppercase"
              style={{ color: theme.hand, opacity: 0.9 }}
            >
              {ampm}
            </span>
            <span
              className="font-mono text-sm tabular-nums"
              style={{ color: "rgba(255,255,255,0.28)" }}
            >
              :{s}
            </span>
          </div>
        </div>

        {/* Date row */}
        <div className="flex items-center justify-between mt-3">
          <p className="text-xs font-medium" style={{ color: theme.hand, opacity: 0.75 }}>
            {dayName}
          </p>
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
            {dateStr}
          </p>
        </div>

        {/* Seconds bar */}
        <div
          className="mt-3 h-px w-full rounded-full overflow-hidden"
          style={{ background: "rgba(255,255,255,0.07)" }}
        >
          <motion.div
            className="h-full rounded-full"
            style={{
              background: `linear-gradient(90deg, ${theme.from}, ${theme.to})`,
              width: `${(now.getSeconds() / 59) * 100}%`,
            }}
            transition={{ duration: 0.3, ease: "linear" }}
          />
        </div>
      </div>
    </div>
  );
}

function AnalogClock({ now, theme }: { now: Date; theme: typeof COLOR_THEMES[number] }) {
  const seconds = now.getSeconds();
  const minutes = now.getMinutes();
  const hours = now.getHours() % 12;

  const sDeg = seconds * 6;
  const mDeg = minutes * 6 + seconds * 0.1;
  const hDeg = hours * 30 + minutes * 0.5;

  const cx = 90;
  const cy = 90;
  const r = 80;

  const hand = (deg: number, len: number) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    return {
      x: cx + Math.cos(rad) * len,
      y: cy + Math.sin(rad) * len,
    };
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative">
        {/* Outer glow ring */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            boxShadow: `0 0 40px ${theme.glow}, 0 0 80px ${theme.glow.replace("0.55", "0.18")}`,
          }}
        />
        <svg
          viewBox="0 0 180 180"
          width="180"
          height="180"
          className="relative drop-shadow-lg"
        >
          {/* Background circle */}
          <defs>
            <radialGradient id={`cg-${theme.key}`} cx="50%" cy="30%" r="70%">
              <stop offset="0%" stopColor={theme.from} stopOpacity="0.28" />
              <stop offset="100%" stopColor="#0a0a0f" stopOpacity="0.9" />
            </radialGradient>
            <radialGradient id={`shine-${theme.key}`} cx="50%" cy="20%" r="60%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.12)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </radialGradient>
          </defs>

          {/* Base circle */}
          <circle
            cx={cx}
            cy={cy}
            r={r + 4}
            fill={`url(#cg-${theme.key})`}
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="1"
          />
          {/* Shine overlay */}
          <circle cx={cx} cy={cy} r={r + 4} fill={`url(#shine-${theme.key})`} />

          {/* Hour tick marks */}
          {Array.from({ length: 12 }, (_, i) => {
            const a = ((i * 30 - 90) * Math.PI) / 180;
            const inner = i % 3 === 0 ? 65 : 70;
            const outer = 76;
            return (
              <line
                key={i}
                x1={cx + Math.cos(a) * inner}
                y1={cy + Math.sin(a) * inner}
                x2={cx + Math.cos(a) * outer}
                y2={cy + Math.sin(a) * outer}
                stroke={i % 3 === 0 ? theme.hand : "rgba(255,255,255,0.18)"}
                strokeWidth={i % 3 === 0 ? 2 : 1}
                strokeLinecap="round"
              />
            );
          })}

          {/* Hour hand */}
          <motion.line
            x1={cx}
            y1={cy}
            x2={hand(hDeg, 45).x}
            y2={hand(hDeg, 45).y}
            stroke={theme.hand}
            strokeWidth="4"
            strokeLinecap="round"
            animate={{ rotate: hDeg }}
            style={{ originX: `${cx}px`, originY: `${cy}px` }}
          />

          {/* Minute hand */}
          <motion.line
            x1={cx}
            y1={cy}
            x2={hand(mDeg, 60).x}
            y2={hand(mDeg, 60).y}
            stroke="rgba(255,255,255,0.85)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Second hand */}
          <motion.line
            x1={cx}
            y1={cy + 12}
            x2={hand(sDeg, 66).x}
            y2={hand(sDeg, 66).y}
            stroke={theme.from}
            strokeWidth="1.5"
            strokeLinecap="round"
            animate={{ rotate: sDeg }}
            style={{ originX: `${cx}px`, originY: `${cy}px` }}
          />

          {/* Center dot */}
          <circle cx={cx} cy={cy} r="4" fill={theme.hand} />
          <circle cx={cx} cy={cy} r="2" fill="white" />
        </svg>
      </div>

      {/* Time text below analog */}
      <p
        className="text-lg font-bold font-mono tabular-nums tracking-wider"
        style={{
          background: `linear-gradient(135deg, ${theme.accent}, ${theme.hand})`,
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        {(now.getHours() % 12 || 12).toString().padStart(2, "0")}:
        {now.getMinutes().toString().padStart(2, "0")}:
        {now.getSeconds().toString().padStart(2, "0")}{" "}
        <span style={{ fontSize: "0.7rem", opacity: 0.7 }}>
          {now.getHours() >= 12 ? "PM" : "AM"}
        </span>
      </p>
    </div>
  );
}

export function MiniClock() {
  const [now, setNow] = useState(new Date());
  const [mode, setMode] = useState<"digital" | "analog">("digital");
  const [themeIdx, setThemeIdx] = useState(0);

  const theme = COLOR_THEMES[themeIdx];

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      style={{
        background: "rgba(255,255,255,0.045)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        border: "1px solid rgba(255,255,255,0.1)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.08)",
      }}
      className="rounded-3xl p-5 space-y-4"
    >
      {/* Clock display */}
      <AnimatePresence mode="wait">
        <motion.div
          key={mode}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
        >
          {mode === "digital" ? (
            <DigitalClock now={now} theme={theme} />
          ) : (
            <AnalogClock now={now} theme={theme} />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Controls row */}
      <div className="flex items-center justify-between pt-1 border-t border-white/[0.06]">
        {/* Mode toggle */}
        <div
          className="flex items-center gap-0.5 rounded-xl p-0.5"
          style={{ background: "rgba(0,0,0,0.3)" }}
        >
          {(["digital", "analog"] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className="px-3 py-1 rounded-lg text-xs font-medium transition-all"
              style={{
                background: mode === m ? `linear-gradient(135deg, ${theme.from}, ${theme.to})` : "transparent",
                color: mode === m ? "#fff" : "rgba(255,255,255,0.4)",
                boxShadow: mode === m ? `0 2px 8px ${theme.glow}` : "none",
              }}
            >
              {m === "digital" ? "Digital" : "Analog"}
            </button>
          ))}
        </div>

        {/* Color dots */}
        <div className="flex items-center gap-1.5">
          {COLOR_THEMES.map((t, i) => (
            <button
              key={t.key}
              onClick={() => setThemeIdx(i)}
              title={t.label}
              className="rounded-full transition-all"
              style={{
                width: themeIdx === i ? "14px" : "10px",
                height: themeIdx === i ? "14px" : "10px",
                background: `linear-gradient(135deg, ${t.from}, ${t.to})`,
                boxShadow: themeIdx === i ? `0 0 8px ${t.glow}` : "none",
                outline: themeIdx === i ? `2px solid rgba(255,255,255,0.3)` : "none",
                outlineOffset: "1px",
              }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
