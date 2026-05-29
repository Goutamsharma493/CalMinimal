import { useEffect } from "react";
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
import { useCreateEvent, useUpdateEvent, getListEventsQueryKey, getGetSummaryQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Event } from "@workspace/api-client-react/src/generated/api.schemas";

const eventSchema = z.object({
  title: z.string().min(1, "Title is required"),
  dateLabel: z.string().min(1, "Date and time are required"),
  color: z.string().min(1, "Color is required"),
});

const presetColors = [
  "#3B82F6", // Blue
  "#8B5CF6", // Violet
  "#D946EF", // Fuchsia
  "#EC4899", // Pink
  "#10B981", // Emerald
  "#F59E0B", // Amber
];

interface EventFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  event?: Event | null;
}

export function EventForm({ open, onOpenChange, event }: EventFormProps) {
  const queryClient = useQueryClient();
  const createEvent = useCreateEvent();
  const updateEvent = useUpdateEvent();

  const form = useForm<z.infer<typeof eventSchema>>({
    resolver: zodResolver(eventSchema),
    defaultValues: {
      title: "",
      dateLabel: "",
      color: presetColors[0],
    },
  });

  useEffect(() => {
    if (event && open) {
      form.reset({
        title: event.title,
        dateLabel: event.dateLabel,
        color: event.color,
      });
    } else if (!open) {
      form.reset({
        title: "",
        dateLabel: "",
        color: presetColors[0],
      });
    }
  }, [event, open, form]);

  const onSubmit = (values: z.infer<typeof eventSchema>) => {
    if (event) {
      updateEvent.mutate(
        { id: event.id, data: values },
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
        { data: values },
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

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] glass-panel border-white/10 text-foreground">
        <DialogHeader>
          <DialogTitle>{event ? "Edit Event" : "New Event"}</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-muted-foreground">Event Title</FormLabel>
                  <FormControl>
                    <Input placeholder="E.g., Design Sync" className="bg-black/20 border-white/10 focus-visible:ring-primary" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="dateLabel"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-muted-foreground">Date & Time</FormLabel>
                  <FormControl>
                    <Input placeholder="E.g., May 30 · 8:00 PM" className="bg-black/20 border-white/10 focus-visible:ring-primary" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="color"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-muted-foreground">Event Color</FormLabel>
                  <div className="flex gap-3">
                    {presetColors.map((color) => (
                      <div
                        key={color}
                        onClick={() => field.onChange(color)}
                        className={`w-8 h-8 rounded-full cursor-pointer transition-all ${field.value === color ? 'ring-2 ring-white scale-110' : 'opacity-70 hover:opacity-100 hover:scale-105'}`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter>
              <Button type="button" variant="outline" className="bg-transparent border-white/10 hover:bg-white/5" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={isPending} className="bg-primary hover:bg-primary/90 text-white">
                {isPending ? "Saving..." : "Save Event"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
