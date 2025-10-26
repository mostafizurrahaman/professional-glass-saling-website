import { z } from "zod";
import { CategorySchema } from "./category.types";
import { ImageSchema, PaginationParams, SortParams } from "./slider.types";

export const ServiceSchema = z.object({
  id: z.string(),
  categoryId: z.string(),
  title: z.string(),
  description: z.string(),
  coverImage: z.union([z.string(), ImageSchema]),
  icon: z.string().optional(),
  isActive: z.boolean().default(true),
  order: z.number(),
  price: z.number().optional(),
  duration: z.string().optional(),
  addons: z.array(z.string()).optional(),
  featured: z.boolean().default(false),
  category: CategorySchema.optional(),
});

export type Service = z.infer<typeof ServiceSchema>;

export const GetAllServicesByCategoriesResponseSchema = z.object({
  success: z.boolean(),
  message: z.string(),
  data: z.object({
    category: CategorySchema,
    services: z.array(ServiceSchema),
  }),
});

export type GetAllServicesByCategoriesResponse = z.infer<typeof GetAllServicesByCategoriesResponseSchema>;

// Extended params for services
export interface GetAllServicesByCategoriesParams extends PaginationParams, SortParams {
  categoryId?: string;
  isActive?: boolean;
  featured?: boolean;
}
