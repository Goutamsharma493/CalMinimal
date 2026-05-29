import { useState } from "react";
import { Layout } from "@/components/layout";
import { useListTasks, useDeleteTask, useUpdateTask, getListTasksQueryKey, getGetSummaryQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Clock, Trash2, Edit2, CheckCircle2, Circle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { TaskForm } from "@/components/task-form";
import { Task } from "@workspace/api-client-react/src/generated/api.schemas";

export default function Tasks() {
  const { data: tasks, isLoading } = useListTasks();
  const deleteTask = useDeleteTask();
  const updateTask = useUpdateTask();
  const queryClient = useQueryClient();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const handleCreate = () => {
    setEditingTask(null);
    setIsFormOpen(true);
  };

  const handleDelete = (id: number) => {
    deleteTask.mutate(
      { id },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListTasksQueryKey() });
          queryClient.invalidateQueries({ queryKey: getGetSummaryQueryKey() });
        }
      }
    );
  };

  const toggleComplete = (task: Task) => {
    updateTask.mutate(
      { id: task.id, data: { completed: !task.completed } },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListTasksQueryKey() });
          queryClient.invalidateQueries({ queryKey: getGetSummaryQueryKey() });
        }
      }
    );
  };

  const pendingTasks = tasks?.filter(t => !t.completed) || [];
  const completedTasks = tasks?.filter(t => t.completed) || [];

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-8 pb-20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Tasks</h1>
            <p className="text-muted-foreground">Manage your daily priorities.</p>
          </div>
          <Button onClick={handleCreate} className="bg-primary hover:bg-primary/90 text-white gap-2 shadow-lg shadow-primary/20">
            <Plus className="w-4 h-4" /> New Task
          </Button>
        </div>

        {isLoading ? (
          <div className="space-y-4">
            {Array(5).fill(0).map((_, i) => (
              <Skeleton key={i} className="h-20 w-full bg-white/5 rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="space-y-12">
            {/* Pending Tasks */}
            <div className="space-y-4">
              <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider pl-2">Pending</h2>
              {pendingTasks.length === 0 ? (
                <div className="glass-card p-8 rounded-2xl text-center text-muted-foreground border-dashed border-white/10">
                  No pending tasks. You're all caught up!
                </div>
              ) : (
                <AnimatePresence>
                  {pendingTasks.map((task, i) => (
                    <motion.div
                      key={task.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="group flex flex-col sm:flex-row sm:items-center justify-between p-5 rounded-2xl glass-card hover:bg-white/10 transition-colors border-l-4"
                      style={{ borderLeftColor: task.color }}
                    >
                      <div className="flex items-center gap-4 mb-4 sm:mb-0">
                        <button
                          onClick={() => toggleComplete(task)}
                          className="text-muted-foreground hover:text-primary transition-colors flex-shrink-0"
                        >
                          <Circle className="w-6 h-6" />
                        </button>
                        <div className="space-y-1">
                          <p className="text-white font-medium text-lg leading-tight">{task.title}</p>
                          <p className="text-sm text-muted-foreground flex items-center gap-1">
                            <Clock className="w-3 h-3" /> {task.time}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity pl-10 sm:pl-0">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-white" onClick={() => handleEdit(task)}>
                          <Edit2 className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive" onClick={() => handleDelete(task.id)} disabled={deleteTask.isPending}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Completed Tasks */}
            {completedTasks.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider pl-2">Completed</h2>
                <div className="space-y-3 opacity-60">
                  {completedTasks.map((task) => (
                    <motion.div
                      key={task.id}
                      layout
                      className="group flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5"
                    >
                      <div className="flex items-center gap-4 mb-4 sm:mb-0">
                        <button
                          onClick={() => toggleComplete(task)}
                          className="text-primary hover:text-primary/80 transition-colors flex-shrink-0"
                        >
                          <CheckCircle2 className="w-6 h-6" />
                        </button>
                        <div>
                          <p className="text-muted-foreground font-medium line-through">{task.title}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 pl-10 sm:pl-0">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive" onClick={() => handleDelete(task.id)} disabled={deleteTask.isPending}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <TaskForm
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        task={editingTask}
      />
    </Layout>
  );
}
