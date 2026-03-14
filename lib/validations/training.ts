import { z } from "zod";

export const TrainingCourseSchema = z.object({
  title: z.string().min(2),
  description: z.string().min(5),
  category: z.string().min(2),
  durationHours: z.coerce.number().min(0.5),
  recurrenceMonths: z.coerce.number().int().min(0).optional(),
});

export type TrainingCourseInput = z.infer<typeof TrainingCourseSchema>;
