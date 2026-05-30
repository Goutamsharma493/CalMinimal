import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Lock } from "lucide-react";
import { AVATARS } from "./avatars";

interface AvatarPickerProps {
  selected: string;
  onSelect: (id: string) => void;
}

const VISIBLE = 3;

export function AvatarPicker({ selected, onSelect }: AvatarPickerProps) {
  const [start, setStart] = useState(() => {
    const idx = AVATARS.findIndex((a) => a.id === selected);
    return Math.max(0, Math.min(idx, AVATARS.length - VISIBLE));
  });
  const [dir, setDir] = useState(0);
  const dragRef = useRef<number | null>(null);

  const canPrev = start > 0;
  const canNext = start + VISIBLE < AVATARS.length;

  function prev() {
    if (!canPrev) return;
    setDir(-1);
    setStart((s) => s - 1);
  }
  function next() {
    if (!canNext) return;
    setDir(1);
    setStart((s) => s + 1);
  }

  const visible = AVATARS.slice(start, start + VISIBLE);

  return (
    <div className="flex flex-col items-center gap-3 w-full">
      {/* Section labels */}
      <div className="flex w-full justify-between text-[10px] text-muted-foreground px-1">
        <span>
          {start < 6 ? "Free" : "Premium"}
        </span>
        <span>{start + VISIBLE > 6 ? "Premium 👑" : "Free"}</span>
      </div>

      {/* Carousel row */}
      <div className="flex items-center gap-2 w-full">
        <button
          onClick={prev}
          disabled={!canPrev}
          className="w-7 h-7 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-white/50 hover:bg-white/10 hover:text-white transition disabled:opacity-20 disabled:cursor-not-allowed shrink-0"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="flex-1 overflow-hidden">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={start}
              className="flex gap-2 justify-center"
              initial={{ x: dir * 60, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -dir * 60, opacity: 0 }}
              transition={{ type: "spring", stiffness: 350, damping: 30 }}
            >
              {visible.map((av) => {
                const isSelected = av.id === selected;
                return (
                  <button
                    key={av.id}
                    onClick={() => !av.premium && onSelect(av.id)}
                    className={`relative flex flex-col items-center gap-1 group transition-all duration-200 ${
                      av.premium ? "cursor-not-allowed" : "cursor-pointer"
                    }`}
                  >
                    <div
                      className={`w-16 h-16 rounded-2xl overflow-hidden border-2 transition-all duration-200 shadow-lg ${
                        isSelected
                          ? "border-primary shadow-primary/40 scale-110"
                          : av.premium
                          ? "border-white/10 opacity-60"
                          : "border-white/10 hover:border-white/30 hover:scale-105"
                      }`}
                    >
                      <av.svg />
                      {av.premium && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-2xl">
                          <div className="flex flex-col items-center gap-0.5">
                            <Lock className="w-4 h-4 text-yellow-400" />
                            <span className="text-[8px] text-yellow-400 font-semibold">PRO</span>
                          </div>
                        </div>
                      )}
                    </div>
                    <span className="text-[10px] text-muted-foreground group-hover:text-white/70 transition truncate w-16 text-center">
                      {av.label}
                    </span>
                  </button>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>

        <button
          onClick={next}
          disabled={!canNext}
          className="w-7 h-7 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-white/50 hover:bg-white/10 hover:text-white transition disabled:opacity-20 disabled:cursor-not-allowed shrink-0"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Dot indicators */}
      <div className="flex gap-1">
        {Array.from({ length: AVATARS.length - VISIBLE + 1 }).map((_, i) => (
          <button
            key={i}
            onClick={() => { setDir(i > start ? 1 : -1); setStart(i); }}
            className={`w-1.5 h-1.5 rounded-full transition-all ${
              i === start ? "bg-primary w-4" : "bg-white/20"
            }`}
          />
        ))}
      </div>

      {/* Premium note */}
      <p className="text-[10px] text-yellow-500/70 flex items-center gap-1">
        <Lock className="w-3 h-3" /> Premium avatars unlock with a Pro subscription
      </p>
    </div>
  );
}
