import { useState } from "react";
import { Layout } from "@/components/layout";
import { useListEvents, useDeleteEvent, getListEventsQueryKey, getGetSummaryQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Calendar, Trash2, Edit2, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { EventForm } from "@/components/event-form";
import { Event } from "@workspace/api-client-react/src/generated/api.schemas";

export default function Events() {
  const { data: events, isLoading } = useListEvents();
  const deleteEvent = useDeleteEvent();
  const queryClient = useQueryClient();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);

  const handleEdit = (event: Event) => {
    setEditingEvent(event);
    setIsFormOpen(true);
  };

  const handleCreate = () => {
    setEditingEvent(null);
    setIsFormOpen(true);
  };

  const handleDelete = (id: number) => {
    deleteEvent.mutate(
      { id },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListEventsQueryKey() });
          queryClient.invalidateQueries({ queryKey: getGetSummaryQueryKey() });
        }
      }
    );
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-8 pb-20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Events</h1>
            <p className="text-muted-foreground">Keep track of your schedule.</p>
          </div>
          <Button onClick={handleCreate} className="bg-accent hover:bg-accent/90 text-white gap-2 shadow-lg shadow-accent/20">
            <Plus className="w-4 h-4" /> New Event
          </Button>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Array(4).fill(0).map((_, i) => (
              <Skeleton key={i} className="h-32 w-full bg-white/5 rounded-2xl" />
            ))}
          </div>
        ) : events?.length === 0 ? (
          <div className="glass-card p-12 rounded-3xl text-center text-muted-foreground border-dashed border-white/10 flex flex-col items-center justify-center">
            <Calendar className="w-12 h-12 mb-4 opacity-20" />
            <p className="text-lg">No events scheduled.</p>
            <p className="text-sm mt-2">Create one to get started.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <AnimatePresence>
              {events?.map((event, i) => (
                <motion.div
                  key={event.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: i * 0.05 }}
                  className="group relative overflow-hidden p-6 rounded-3xl glass-card hover:bg-white/10 transition-colors flex flex-col justify-between min-h-[160px]"
                >
                  <div 
                    className="absolute top-0 left-0 right-0 h-1" 
                    style={{ backgroundColor: event.color }} 
                  />
                  
                  <div className="space-y-4">
                    <div className="flex justify-between items-start gap-4">
                      <h3 className="text-xl font-medium text-white leading-tight">{event.title}</h3>
                      <div className="w-3 h-3 rounded-full flex-shrink-0 mt-1" style={{ backgroundColor: event.color, boxShadow: `0 0 10px ${event.color}` }} />
                    </div>
                    
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-white/50" />
                        <span>{event.dateLabel}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-2 mt-4 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button variant="secondary" size="sm" className="bg-white/5 hover:bg-white/10 text-white border-none" onClick={() => handleEdit(event)}>
                      <Edit2 className="w-4 h-4 mr-2" /> Edit
                    </Button>
                    <Button variant="secondary" size="icon" className="bg-white/5 hover:bg-destructive/20 text-muted-foreground hover:text-destructive border-none" onClick={() => handleDelete(event.id)} disabled={deleteEvent.isPending}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      <EventForm
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        event={editingEvent}
      />
    </Layout>
  );
}
