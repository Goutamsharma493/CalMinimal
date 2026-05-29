import { useState } from "react";
import { Layout } from "@/components/layout";
import { MiniClock } from "@/components/mini-clock";
import { useGetSummary, useListTasks, useListEvents, useUpdateTask } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Clock, Calendar as CalendarIcon, ArrowRight } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { getGetSummaryQueryKey, getListTasksQueryKey } from "@workspace/api-client-react";
import { Link } from "wouter";

const WEEK_DAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const EVENT_DOTS = new Set([5, 12, 18, 24, 30]);

function MinimalistCalendar() {
  const today = new Date();
  const todayY = today.getFullYear();
  const todayM = today.getMonth();
  const todayD = today.getDate();

  // Store selected as { year, month, day } so it works across all months
  const [sel, setSel] = useState({ year: todayY, month: todayM, day: todayD });
  const [viewDate, setViewDate] = useState(new Date(todayY, todayM, 1));

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDow = new Date(year, month, 1).getDay();
  const monthName = viewDate.toLocaleDateString("en-US", { month: "long", year: "numeric" });

  const prev = () => setViewDate(new Date(year, month - 1, 1));
  const next = () => setViewDate(new Date(year, month + 1, 1));

  return (
    <div className="space-y-3">
      {/* Month nav */}
      <div className="flex items-center justify-between px-1">
        <button
          onClick={prev}
          className="w-7 h-7 rounded-xl flex items-center justify-center transition-colors text-white/40 hover:text-white hover:bg-white/8"
        >
          ‹
        </button>
        <p className="text-sm font-medium text-white/80 tracking-wide">{monthName}</p>
        <button
          onClick={next}
          className="w-7 h-7 rounded-xl flex items-center justify-center transition-colors text-white/40 hover:text-white hover:bg-white/8"
        >
          ›
        </button>
      </div>

      {/* Today button — only shown when not viewing current month */}
      {(year !== todayY || month !== todayM) && (
        <div className="flex justify-center">
          <button
            onClick={() => {
              setViewDate(new Date(todayY, todayM, 1));
              setSel({ year: todayY, month: todayM, day: todayD });
            }}
            className="text-[11px] font-medium px-3 py-1 rounded-lg transition-all"
            style={{
              background: "rgba(124,58,237,0.18)",
              border: "1px solid rgba(124,58,237,0.35)",
              color: "rgba(196,181,253,0.9)",
            }}
          >
            ↩ Today
          </button>
        </div>
      )}

      {/* Weekday labels */}
      <div className="grid grid-cols-7 gap-1 text-center">
        {WEEK_DAYS.map((d) => (
          <div key={d} className="text-[11px] font-medium py-1" style={{ color: "rgba(255,255,255,0.28)" }}>
            {d}
          </div>
        ))}

        {/* Blank leading cells */}
        {Array.from({ length: firstDow }).map((_, i) => (
          <div key={`b${i}`} />
        ))}

        {/* Day cells */}
        {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
          const isToday = year === todayY && month === todayM && day === todayD;
          const isSel = year === sel.year && month === sel.month && day === sel.day && !isToday;
          const hasDot = EVENT_DOTS.has(day) && !isToday;

          return (
            <motion.button
              key={day}
              onClick={() => setSel({ year, month, day })}
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.9 }}
              className="aspect-square rounded-xl flex items-center justify-center text-xs relative outline-none"
              style={{
                background: isToday
                  ? "linear-gradient(135deg, #7c3aed, #db2777)"
                  : isSel
                  ? "rgba(124,58,237,0.22)"
                  : "transparent",
                boxShadow: isToday ? "0 0 12px rgba(124,58,237,0.45)" : "none",
                color: isToday
                  ? "#fff"
                  : isSel
                  ? "#c4b5fd"
                  : "rgba(255,255,255,0.6)",
                fontWeight: isToday || isSel ? 700 : 400,
                border: isSel ? "1px solid rgba(124,58,237,0.35)" : "1px solid transparent",
                transition: "background 0.15s, border 0.15s",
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
    </div>
  );
}

export default function Home() {
  const { data: summary, isLoading: isLoadingSummary } = useGetSummary();
  const { data: tasks, isLoading: isLoadingTasks } = useListTasks();
  const { data: events, isLoading: isLoadingEvents } = useListEvents();

  const updateTask = useUpdateTask();
  const queryClient = useQueryClient();

  const toggleTask = (id: number, currentCompleted: boolean) => {
    updateTask.mutate(
      { id, data: { completed: !currentCompleted } },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListTasksQueryKey() });
          queryClient.invalidateQueries({ queryKey: getGetSummaryQueryKey() });
        },
      }
    );
  };

  const pendingTasks = tasks?.filter((t) => !t.completed).slice(0, 5) || [];
  const upcomingEvents = events?.slice(0, 3) || [];

  const glassCard: React.CSSProperties = {
    background: "rgba(255,255,255,0.045)",
    backdropFilter: "blur(24px)",
    WebkitBackdropFilter: "blur(24px)",
    border: "1px solid rgba(255,255,255,0.09)",
    boxShadow: "0 8px 32px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.07)",
  };

  return (
    <Layout>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* ── Left column ── */}
        <div className="col-span-1 lg:col-span-4 space-y-4">

          {/* Greeting */}
          <div className="px-1 space-y-1">
            <p className="text-xs uppercase tracking-widest" style={{ color: "rgba(167,139,250,0.7)" }}>
              Your Personal Planner
            </p>
            <h1 className="text-3xl font-bold text-white tracking-tight">FocusFlow</h1>
          </div>

          {/* Live clock */}
          <MiniClock />

          {/* Stats pill row */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            style={glassCard}
            className="rounded-3xl p-5 grid grid-cols-2 gap-4"
          >
            <div>
              <p className="text-xs text-white/40 uppercase tracking-widest">Tasks</p>
              {isLoadingSummary ? (
                <Skeleton className="h-8 w-12 mt-1 bg-white/10 rounded-lg" />
              ) : (
                <p className="text-3xl font-bold text-white mt-1">{summary?.totalTasks ?? 0}</p>
              )}
            </div>
            <div>
              <p className="text-xs text-white/40 uppercase tracking-widest">Pending</p>
              {isLoadingSummary ? (
                <Skeleton className="h-8 w-12 mt-1 bg-white/10 rounded-lg" />
              ) : (
                <p className="text-3xl font-bold text-white mt-1">{summary?.pendingTasks ?? 0}</p>
              )}
            </div>
          </motion.div>

          {/* Minimalist calendar */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            style={glassCard}
            className="rounded-3xl p-5"
          >
            <MinimalistCalendar />
          </motion.div>
        </div>

        {/* ── Right column ── */}
        <div className="col-span-1 lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Priority Tasks */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            style={glassCard}
            className="rounded-3xl p-6 flex flex-col"
            css-min-height="420px"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-base font-semibold text-white">Today's Tasks</h2>
                <p className="text-xs text-white/40 mt-0.5">
                  {pendingTasks.length} remaining
                </p>
              </div>
              <Link
                href="/tasks"
                className="text-xs flex items-center gap-1 transition-colors"
                style={{ color: "rgba(167,139,250,0.7)" }}
              >
                View all <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto">
              {isLoadingTasks
                ? Array(3)
                    .fill(0)
                    .map((_, i) => (
                      <Skeleton key={i} className="h-16 w-full bg-white/5 rounded-2xl" />
                    ))
                : pendingTasks.length > 0
                ? pendingTasks.map((task, i) => (
                    <motion.button
                      key={task.id}
                      onClick={() => toggleTask(task.id, task.completed)}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.08 * i }}
                      whileHover={{ x: 3 }}
                      className="w-full flex items-center gap-3 rounded-2xl p-3.5 text-left outline-none"
                      style={{
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(255,255,255,0.07)",
                      }}
                    >
                      <span
                        className="w-3 h-3 rounded-full shrink-0"
                        style={{ background: task.color, boxShadow: `0 0 7px ${task.color}99` }}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-white truncate">{task.title}</p>
                        <p className="text-xs mt-0.5 flex items-center gap-1" style={{ color: "rgba(255,255,255,0.35)" }}>
                          <Clock className="w-3 h-3" /> {task.time}
                        </p>
                      </div>
                      <div
                        className="w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0"
                        style={{ borderColor: "rgba(255,255,255,0.2)" }}
                      />
                    </motion.button>
                  ))
                : (
                  <div className="flex flex-col items-center justify-center py-10 text-white/25">
                    <Check className="w-10 h-10 mb-3 opacity-50" />
                    <p className="text-sm">All caught up</p>
                  </div>
                )}
            </div>
          </motion.div>

          {/* Upcoming Events */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.38 }}
            style={{
              ...glassCard,
              background: "linear-gradient(135deg, rgba(124,58,237,0.1), rgba(219,39,119,0.05))",
            }}
            className="rounded-3xl p-6 flex flex-col"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-base font-semibold text-white">Upcoming Events</h2>
                <p className="text-xs text-white/40 mt-0.5">Clean timeline management</p>
              </div>
              <Link
                href="/events"
                className="text-xs flex items-center gap-1 transition-colors"
                style={{ color: "rgba(167,139,250,0.7)" }}
              >
                View all <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto">
              {isLoadingEvents
                ? Array(3)
                    .fill(0)
                    .map((_, i) => (
                      <Skeleton key={i} className="h-20 w-full bg-white/5 rounded-2xl" />
                    ))
                : upcomingEvents.length > 0
                ? upcomingEvents.map((event, i) => (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 * i }}
                      whileHover={{ x: 4 }}
                      className="relative flex items-center justify-between rounded-2xl p-4"
                      style={{
                        background: "rgba(0,0,0,0.28)",
                        border: "1px solid rgba(255,255,255,0.07)",
                        backdropFilter: "blur(12px)",
                      }}
                    >
                      <div>
                        <p className="text-sm font-medium text-white">{event.title}</p>
                        <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.38)" }}>
                          {event.dateLabel}
                        </p>
                      </div>
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ background: event.color, boxShadow: `0 0 7px ${event.color}99` }}
                      />
                    </motion.div>
                  ))
                : (
                  <div className="flex flex-col items-center justify-center py-10 text-white/25">
                    <CalendarIcon className="w-10 h-10 mb-3 opacity-50" />
                    <p className="text-sm">No upcoming events</p>
                  </div>
                )}
            </div>
          </motion.div>

        </div>
      </div>
    </Layout>
  );
}
