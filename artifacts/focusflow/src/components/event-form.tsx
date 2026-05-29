import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  useCreateEvent,
  useUpdateEvent,
  getListEventsQueryKey,
  getGetSummaryQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Event } from "@workspace/api-client-react/src/generated/api.schemas";
import { CalendarDays, Clock } from "lucide-react";

const eventSchema = z.object({
  title: z.string().min(1, "Title is required"),
  eventDate: z.string().min(1, "Date is required"),
  eventTime: z.string().min(1, "Time is required"),
  color: z.string().min(1, "Color is required"),
});

type FormValues = z.infer<typeof eventSchema>;

const PRESET_COLORS = [
  { hex: "#3B82F6", label: "Blue" },
  { hex: "#8B5CF6", label: "Violet" },
  { hex: "#D946EF", label: "Fuchsia" },
  { hex: "#EC4899", label: "Pink" },
  { hex: "#10B981", label: "Emerald" },
  { hex: "#F59E0B", label: "Amber" },
];

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function nowTimeStr() {
  const d = new Date();
  return `${d.getHours().toString().padStart(2, "0")}:${d.getMinutes().toString().padStart(2, "0")}`;
}

/** Format YYYY-MM-DD + HH:MM → "Jun 1 · 6:00 AM" */
function toDateLabel(date: string, time: string): string {
  if (!date || !time) return "";
  const [year, month, day] = date.split("-").map(Number);
  const [hh, mm] = time.split(":").map(Number);
  const d = new Date(year, month - 1, day, hh, mm);
  const datePart = d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  const timePart = d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  return `${datePart} · ${timePart}`;
}

/** Try to parse existing "Jun 1 · 6:00 AM" back to { date, time } */
function parseDateLabel(label: string): { date: string; time: string } | null {
  try {
    const [datePart, timePart] = label.split(" · ");
    if (!datePart || !timePart) return null;
    const parsed = new Date(`${datePart}, ${new Date().getFullYear()} ${timePart}`);
    if (isNaN(parsed.getTime())) return null;
    const date = parsed.toISOString().slice(0, 10);
    const time = `${parsed.getHours().toString().padStart(2, "0")}:${parsed.getMinutes().toString().padStart(2, "0")}`;
    return { date, time };
  } catch {
    return null;
  }
}

interface EventFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  event?: Event | null;
}

export function EventForm({ open, onOpenChange, event }: EventFormProps) {
  const queryClient = useQueryClient();
  const createEvent = useCreateEvent();
  const updateEvent = useUpdateEvent();

  const form = useForm<FormValues>({
    resolver: zodResolver(eventSchema),
    defaultValues: {
      title: "",
      eventDate: todayStr(),
      eventTime: nowTimeStr(),
      color: PRESET_COLORS[0].hex,
    },
  });

  useEffect(() => {
    if (event && open) {
      const parsed = parseDateLabel(event.dateLabel);
      form.reset({
        title: event.title,
        eventDate: parsed?.date ?? todayStr(),
        eventTime: parsed?.time ?? nowTimeStr(),
        color: event.color,
      });
    } else if (!open) {
      form.reset({
        title: "",
        eventDate: todayStr(),
        eventTime: nowTimeStr(),
        color: PRESET_COLORS[0].hex,
      });
    }
  }, [event, open, form]);

  const onSubmit = (values: FormValues) => {
    const dateLabel = toDateLabel(values.eventDate, values.eventTime);
    const payload = { title: values.title, dateLabel, color: values.color };

    if (event) {
      updateEvent.mutate(
        { id: event.id, data: payload },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: getListEventsQueryKey() });
            queryClient.invalidateQueries({ queryKey: getGetSummaryQueryKey() });
            onOpenChange(false);
          },
        }
      );
    } else {
      createEvent.mutate(
        { data: payload },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: getListEventsQueryKey() });
            queryClient.invalidateQueries({ queryKey: getGetSummaryQueryKey() });
            onOpenChange(false);
          },
        }
      );
    }
  };

  const isPending = createEvent.isPending || updateEvent.isPending;

  /* Live preview of the formatted date label */
  const watchDate = form.watch("eventDate");
  const watchTime = form.watch("eventTime");
  const preview = watchDate && watchTime ? toDateLabel(watchDate, watchTime) : "";

  const inputCls =
    "w-full rounded-xl bg-black/30 border border-white/10 text-white px-3 py-2.5 text-sm outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/40 transition-all placeholder:text-white/25 appearance-none";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[440px] glass-panel border-white/10 text-foreground">
        <DialogHeader>
          <DialogTitle className="text-white text-lg">
            {event ? "Edit Event" : "New Event"}
          </DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5 pt-1">

            {/* Title */}
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white/50 text-xs uppercase tracking-widest">
                    Event Title
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g. Design Sync"
                      className="bg-black/20 border-white/10 focus-visible:ring-primary text-white placeholder:text-white/25"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Date + Time row */}
            <div className="space-y-2">
              <p className="text-white/50 text-xs uppercase tracking-widest">Date & Time</p>
              <div className="grid grid-cols-2 gap-3">

                {/* Date picker */}
                <FormField
                  control={form.control}
                  name="eventDate"
                  render={({ field }) => (
                    <FormItem className="space-y-0">
                      <FormControl>
                        <div className="relative">
                          <CalendarDays
                            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none"
                            style={{ color: "rgba(167,139,250,0.7)" }}
                          />
                          <input
                            type="date"
                            className={inputCls}
                            style={{ paddingLeft: "2.2rem", colorScheme: "dark" }}
                            {...field}
                          />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Time picker */}
                <FormField
                  control={form.control}
                  name="eventTime"
                  render={({ field }) => (
                    <FormItem className="space-y-0">
                      <FormControl>
                        <div className="relative">
                          <Clock
                            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none"
                            style={{ color: "rgba(167,139,250,0.7)" }}
                          />
                          <input
                            type="time"
                            className={inputCls}
                            style={{ paddingLeft: "2.2rem", colorScheme: "dark" }}
                            {...field}
                          />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Preview pill */}
              {preview && (
                <div
                  className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs"
                  style={{
                    background: "rgba(124,58,237,0.12)",
                    border: "1px solid rgba(124,58,237,0.25)",
                    color: "rgba(196,181,253,0.9)",
                  }}
                >
                  <CalendarDays className="w-3.5 h-3.5 shrink-0" />
                  <span>{preview}</span>
                </div>
              )}
            </div>

            {/* Color */}
            <FormField
              control={form.control}
              name="color"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white/50 text-xs uppercase tracking-widest">
                    Color
                  </FormLabel>
                  <div className="flex gap-3 pt-0.5">
                    {PRESET_COLORS.map(({ hex, label }) => (
                      <button
                        key={hex}
                        type="button"
                        title={label}
                        onClick={() => field.onChange(hex)}
                        className="w-8 h-8 rounded-full transition-all outline-none"
                        style={{
                          backgroundColor: hex,
                          boxShadow:
                            field.value === hex
                              ? `0 0 0 2px #fff, 0 0 10px ${hex}`
                              : "none",
                          transform: field.value === hex ? "scale(1.15)" : "scale(1)",
                        }}
                      />
                    ))}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter className="pt-2">
              <Button
                type="button"
                variant="outline"
                className="bg-transparent border-white/10 hover:bg-white/5 text-white/60"
                onClick={() => onOpenChange(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isPending}
                className="bg-primary hover:bg-primary/90 text-white"
              >
                {isPending ? "Saving…" : event ? "Update Event" : "Create Event"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
