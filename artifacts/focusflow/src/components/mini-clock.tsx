import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export function MiniClock() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const hours = now.getHours();
  const minutes = now.getMinutes().toString().padStart(2, "0");
  const seconds = now.getSeconds().toString().padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";
  const h12 = (hours % 12 || 12).toString().padStart(2, "0");

  const dayName = now.toLocaleDateString("en-US", { weekday: "long" });
  const dateStr = now.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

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
      className="rounded-3xl p-5 relative overflow-hidden"
    >
      {/* Subtle glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 50% 0%, rgba(124,58,237,0.18) 0%, transparent 70%)",
        }}
      />

      <div className="relative flex items-end justify-between">
        {/* Time */}
        <div>
          <div className="flex items-end gap-1.5 leading-none">
            <span
              className="text-5xl font-bold tabular-nums tracking-tight"
              style={{
                background: "linear-gradient(135deg, #e9d5ff 0%, #a78bfa 50%, #7c3aed 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {h12}:{minutes}
            </span>
            <div className="flex flex-col items-start gap-0.5 pb-1">
              <span
                className="text-xs font-semibold tracking-widest uppercase"
                style={{ color: "rgba(167,139,250,0.8)" }}
              >
                {ampm}
              </span>
              <span
                className="text-xs font-mono tabular-nums"
                style={{ color: "rgba(255,255,255,0.3)" }}
              >
                :{seconds}
              </span>
            </div>
          </div>
        </div>

        {/* Date */}
        <div className="text-right pb-0.5">
          <p className="text-xs font-medium" style={{ color: "rgba(167,139,250,0.7)" }}>
            {dayName}
          </p>
          <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.3)" }}>
            {dateStr}
          </p>
        </div>
      </div>

      {/* Progress bar — seconds */}
      <div
        className="mt-4 h-px w-full rounded-full overflow-hidden"
        style={{ background: "rgba(255,255,255,0.07)" }}
      >
        <motion.div
          className="h-full rounded-full"
          style={{
            background: "linear-gradient(90deg, #7c3aed, #db2777)",
            width: `${(now.getSeconds() / 59) * 100}%`,
          }}
          transition={{ duration: 0.4, ease: "linear" }}
        />
      </div>
    </motion.div>
  );
}
