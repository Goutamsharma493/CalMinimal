import { useState } from "react";
import { Layout } from "@/components/layout";
import { Calendar } from "@/components/ui/calendar";
import { useGetSummary, useListTasks, useListEvents, useUpdateTask } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";
import { Check, Clock, Calendar as CalendarIcon, ArrowRight, MoreHorizontal } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { getListTasksQueryKey, getGetSummaryQueryKey } from "@workspace/api-client-react";
import { Link } from "wouter";

export default function Home() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  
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
        }
      }
    );
  };

  const pendingTasks = tasks?.filter(t => !t.completed).slice(0, 5) || [];
  const upcomingEvents = events?.slice(0, 3) || [];

  return (
    <Layout>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Calendar & Stats */}
        <div className="col-span-1 lg:col-span-4 space-y-8">
          {/* Greeting */}
          <div className="space-y-2">
            <h1 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-white to-white/60">
              Good Morning.
            </h1>
            <p className="text-muted-foreground text-lg">
              Here is your focus for today.
            </p>
          </div>

          {/* Stats Glass Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="glass-card rounded-3xl p-6 grid grid-cols-2 gap-4"
          >
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Pending Tasks</p>
              {isLoadingSummary ? <Skeleton className="h-8 w-16 bg-white/10" /> : (
                <p className="text-3xl font-medium text-white">{summary?.pendingTasks || 0}</p>
              )}
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Events Today</p>
              {isLoadingSummary ? <Skeleton className="h-8 w-16 bg-white/10" /> : (
                <p className="text-3xl font-medium text-white">{summary?.upcomingEvents || 0}</p>
              )}
            </div>
          </motion.div>

          {/* Calendar */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="glass-card rounded-3xl p-4 sm:p-6"
          >
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="bg-transparent text-white w-full flex justify-center [&_.rdp-day_button]:hover:bg-white/10 [&_.rdp-day_button[data-selected]]:bg-primary [&_.rdp-day_button[data-selected]]:text-primary-foreground [&_.rdp-nav_button]:hover:bg-white/10"
            />
          </motion.div>
        </div>

        {/* Right Column: Tasks and Events */}
        <div className="col-span-1 lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Priority Tasks */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card rounded-3xl p-6 md:p-8 flex flex-col h-[500px]"
          >
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-medium text-white flex items-center gap-2">
                <Check className="w-5 h-5 text-primary" />
                Priority Tasks
              </h2>
              <Link href="/tasks" className="text-sm text-muted-foreground hover:text-white transition-colors flex items-center gap-1">
                View all <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="flex-1 overflow-y-auto hide-scrollbar space-y-4 pr-2">
              {isLoadingTasks ? (
                Array(4).fill(0).map((_, i) => (
                  <Skeleton key={i} className="h-20 w-full bg-white/5 rounded-2xl" />
                ))
              ) : pendingTasks.length > 0 ? (
                <div className="space-y-4">
                  {pendingTasks.map((task, i) => (
                    <motion.div
                      key={task.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 * i }}
                      className="group flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <button
                          onClick={() => toggleTask(task.id, task.completed)}
                          className="w-6 h-6 rounded-full border-2 border-muted-foreground/50 hover:border-primary flex items-center justify-center transition-colors"
                        >
                          <div className="w-2.5 h-2.5 rounded-full bg-primary opacity-0 scale-50 transition-all group-active:scale-100 group-active:opacity-50" />
                        </button>
                        <div className="space-y-1">
                          <p className="text-white font-medium">{task.title}</p>
                          <p className="text-xs text-muted-foreground flex items-center gap-1">
                            <Clock className="w-3 h-3" /> {task.time}
                          </p>
                        </div>
                      </div>
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: task.color }} />
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-muted-foreground">
                  <Check className="w-12 h-12 mb-4 opacity-20" />
                  <p>All caught up for now.</p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Upcoming Events */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-card rounded-3xl p-6 md:p-8 flex flex-col h-[500px]"
          >
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-medium text-white flex items-center gap-2">
                <CalendarIcon className="w-5 h-5 text-accent" />
                Upcoming
              </h2>
              <Link href="/events" className="text-sm text-muted-foreground hover:text-white transition-colors flex items-center gap-1">
                View all <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="flex-1 overflow-y-auto hide-scrollbar space-y-4 pr-2">
              {isLoadingEvents ? (
                Array(3).fill(0).map((_, i) => (
                  <Skeleton key={i} className="h-24 w-full bg-white/5 rounded-2xl" />
                ))
              ) : upcomingEvents.length > 0 ? (
                <div className="space-y-4">
                  {upcomingEvents.map((event, i) => (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 * i }}
                      className="relative overflow-hidden p-5 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors"
                    >
                      <div 
                        className="absolute left-0 top-0 bottom-0 w-1" 
                        style={{ backgroundColor: event.color }} 
                      />
                      <div className="space-y-2 pl-2">
                        <p className="text-white font-medium text-lg">{event.title}</p>
                        <p className="text-sm text-muted-foreground">{event.dateLabel}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-muted-foreground">
                  <CalendarIcon className="w-12 h-12 mb-4 opacity-20" />
                  <p>No upcoming events.</p>
                </div>
              )}
            </div>
          </motion.div>

        </div>
      </div>
    </Layout>
  );
}
