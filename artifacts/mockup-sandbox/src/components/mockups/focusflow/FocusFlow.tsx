import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Plus, Calendar, Sparkles } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  }),
};

const tasks = [
  { title: "Morning Workout", time: "6:00 AM", completed: true, accent: "#34d399" },
  { title: "Study & Reading", time: "9:30 AM", completed: false, accent: "#a78bfa" },
  { title: "Business Planning", time: "7:00 PM", completed: false, accent: "#fb923c" },
];

const events = [
  { title: "Project Deadline", date: "May 30 · 8:00 PM", color: "#fb923c" },
  { title: "Gym Session", date: "Jun 1 · 6:00 AM", color: "#34d399" },
  { title: "Team Standup", date: "Jun 2 · 10:00 AM", color: "#60a5fa" },
];

const weekDays = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const eventDots = new Set([5, 12, 18, 24, 30]);

export function FocusFlow() {
  const today = new Date();
  const currentDay = today.getDate();
  const monthName = today.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  const dayName = today.toLocaleDateString("en-US", { weekday: "long" });

  const [selected, setSelected] = useState(currentDay);
  const [taskStates, setTaskStates] = useState(tasks.map((t) => t.completed));

  const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
  const firstDow = new Date(today.getFullYear(), today.getMonth(), 1).getDay();
  const monthDays = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const blanks = Array.from({ length: firstDow });

  const pendingCount = taskStates.filter((c) => !c).length;

  const toggleTask = (i: number) =>
    setTaskStates((prev) => prev.map((v, idx) => (idx === i ? !v : v)));

  return (
    <div
      className="min-h-screen w-full flex items-start justify-center py-8 px-4 font-sans"
      style={{
        background: "linear-gradient(135deg, #0f0617 0%, #0d1117 40%, #080d1a 100%)",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Ambient blobs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div
          className="absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full opacity-25"
          style={{
            background: "radial-gradient(circle, #7c3aed 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
        <div
          className="absolute top-1/2 -right-40 w-[400px] h-[400px] rounded-full opacity-20"
          style={{
            background: "radial-gradient(circle, #db2777 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
        <div
          className="absolute bottom-0 left-1/3 w-[360px] h-[360px] rounded-full opacity-15"
          style={{
            background: "radial-gradient(circle, #2563eb 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
      </div>

      <div className="relative w-full max-w-sm space-y-4">

        {/* ── Header ── */}
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex items-center justify-between px-1"
        >
          <div>
            <p className="text-xs text-white/40 tracking-widest uppercase">Your Personal Planner</p>
            <h1 className="text-2xl font-bold text-white tracking-tight mt-0.5">FocusFlow</h1>
          </div>
          <motion.div
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="w-11 h-11 rounded-2xl flex items-center justify-center cursor-pointer"
            style={{
              background: "linear-gradient(135deg, #7c3aed, #db2777)",
              boxShadow: "0 0 24px rgba(124,58,237,0.5)",
            }}
          >
            <Sparkles size={18} className="text-white" />
          </motion.div>
        </motion.div>

        {/* ── Calendar Card ── */}
        <motion.div
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="rounded-3xl p-5 space-y-4"
          style={{
            background: "rgba(255,255,255,0.045)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            border: "1px solid rgba(255,255,255,0.1)",
            boxShadow: "0 8px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08)",
          }}
        >
          {/* Month header */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-white/40 uppercase tracking-widest">{dayName}</p>
              <h2 className="text-xl font-semibold text-white mt-0.5">{monthName}</h2>
            </div>
            <div
              className="px-4 py-2 rounded-2xl text-center"
              style={{
                background: "rgba(255,255,255,0.07)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <p className="text-[10px] text-white/40 uppercase tracking-widest">Tasks</p>
              <p className="text-lg font-bold text-white">{tasks.length}</p>
            </div>
          </div>

          {/* Weekday labels */}
          <div className="grid grid-cols-7 gap-1 text-center">
            {weekDays.map((d) => (
              <div key={d} className="text-[11px] font-medium text-white/30 py-1">{d}</div>
            ))}

            {/* Blank leading cells */}
            {blanks.map((_, i) => <div key={`b${i}`} />)}

            {/* Days */}
            {monthDays.map((day) => {
              const isToday = day === currentDay;
              const isSel = day === selected;
              const hasDot = eventDots.has(day) && !isToday;

              return (
                <motion.button
                  key={day}
                  onClick={() => setSelected(day)}
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.9 }}
                  className="aspect-square rounded-xl flex items-center justify-center text-sm relative outline-none"
                  style={{
                    background: isToday
                      ? "linear-gradient(135deg, #7c3aed, #db2777)"
                      : isSel
                      ? "rgba(124,58,237,0.25)"
                      : "transparent",
                    boxShadow: isToday ? "0 0 14px rgba(124,58,237,0.5)" : "none",
                    color: isToday ? "#fff" : isSel ? "#c4b5fd" : "rgba(255,255,255,0.65)",
                    fontWeight: isToday || isSel ? 700 : 400,
                    border: isSel && !isToday ? "1px solid rgba(124,58,237,0.4)" : "1px solid transparent",
                  }}
                >
                  {day}
                  {hasDot && (
                    <span
                      className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                      style={{ background: "#34d399" }}
                    />
                  )}
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* ── Tasks Card ── */}
        <motion.div
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="rounded-3xl p-5"
          style={{
            background: "rgba(255,255,255,0.045)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            border: "1px solid rgba(255,255,255,0.1)",
            boxShadow: "0 8px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08)",
          }}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-semibold text-white">Today's Tasks</h3>
              <p className="text-xs text-white/40 mt-0.5">{pendingCount} remaining</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-9 h-9 rounded-xl flex items-center justify-center cursor-pointer"
              style={{
                background: "linear-gradient(135deg, #7c3aed, #db2777)",
                boxShadow: "0 0 16px rgba(124,58,237,0.4)",
              }}
            >
              <Plus size={16} className="text-white" />
            </motion.button>
          </div>

          <div className="space-y-3">
            {tasks.map((task, i) => (
              <motion.button
                key={i}
                onClick={() => toggleTask(i)}
                layout
                whileHover={{ x: 3 }}
                className="w-full flex items-center gap-3 rounded-2xl p-3.5 text-left cursor-pointer outline-none"
                style={{
                  background: taskStates[i]
                    ? "rgba(52,211,153,0.07)"
                    : "rgba(255,255,255,0.04)",
                  border: taskStates[i]
                    ? "1px solid rgba(52,211,153,0.2)"
                    : "1px solid rgba(255,255,255,0.07)",
                  transition: "background 0.2s, border 0.2s",
                }}
              >
                <span
                  className="w-3 h-3 rounded-full shrink-0"
                  style={{ background: task.accent, boxShadow: `0 0 8px ${task.accent}88` }}
                />
                <div className="flex-1 min-w-0">
                  <p
                    className="text-sm font-medium truncate"
                    style={{
                      color: taskStates[i] ? "rgba(255,255,255,0.35)" : "rgba(255,255,255,0.9)",
                      textDecoration: taskStates[i] ? "line-through" : "none",
                    }}
                  >
                    {task.title}
                  </p>
                  <p className="text-xs text-white/30 mt-0.5">{task.time}</p>
                </div>
                <motion.div
                  animate={{
                    background: taskStates[i] ? "#34d399" : "transparent",
                    borderColor: taskStates[i] ? "#34d399" : "rgba(255,255,255,0.2)",
                  }}
                  transition={{ duration: 0.2 }}
                  className="w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0"
                >
                  <AnimatePresence>
                    {taskStates[i] && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      >
                        <Check size={12} className="text-zinc-900" strokeWidth={3} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* ── Events Card ── */}
        <motion.div
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="rounded-3xl p-5"
          style={{
            background: "linear-gradient(135deg, rgba(124,58,237,0.12), rgba(219,39,119,0.06))",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            border: "1px solid rgba(124,58,237,0.2)",
            boxShadow: "0 8px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)",
          }}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-semibold text-white">Upcoming Events</h3>
              <p className="text-xs text-white/40 mt-0.5">Clean timeline management</p>
            </div>
            <Calendar size={16} className="text-violet-400" />
          </div>

          <div className="space-y-2.5">
            {events.map((ev, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.08, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ x: 4 }}
                className="flex items-center justify-between rounded-2xl p-3.5"
                style={{
                  background: "rgba(0,0,0,0.3)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  backdropFilter: "blur(12px)",
                }}
              >
                <div>
                  <p className="text-sm font-medium text-white">{ev.title}</p>
                  <p className="text-xs text-white/40 mt-0.5">{ev.date}</p>
                </div>
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ background: ev.color, boxShadow: `0 0 8px ${ev.color}88` }}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── Footer ── */}
        <motion.p
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-center text-xs text-white/20 py-2"
        >
          FocusFlow · Calendar · Tasks · Events
        </motion.p>

      </div>
    </div>
  );
}
