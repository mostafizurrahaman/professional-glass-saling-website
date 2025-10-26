import { z } from "zod";
import { ImageSchema, PaginationParams, SortParams } from "./slider.types";

export const TestimonialSchema = z.object({
  id: z.string(),
  name: z.string(),
  role: z.string(),
  company: z.string(),
  content: z.string(),
  avatar: z.union([z.string(), ImageSchema]).optional(),
  rating: z.number().min(1).max(5),
  isActive: z.boolean().default(true),
  order: z.number(),
});

export type Testimonial = z.infer<typeof TestimonialSchema>;

export const GetAllTestimonialsResponseSchema = z.object({
  success: z.boolean(),
  message: z.string(),
  data: z.array(TestimonialSchema),
});

export type GetAllTestimonialsResponse = z.infer<typeof GetAllTestimonialsResponseSchema>;

// Extended params for testimonials
export interface GetAllTestimonialsParams extends PaginationParams, SortParams {
  isActive?: boolean;
  rating?: number;
}
