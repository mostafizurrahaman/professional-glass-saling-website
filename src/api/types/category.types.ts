import { z } from "zod";
import { ImageSchema, PaginationParams, SortParams } from "./slider.types";

export const CategorySchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string().optional(),
  icon: z.string().optional(),
  image: z.union([z.string(), ImageSchema]).optional(),
  isActive: z.boolean().default(true),
  order: z.number(),
  servicesCount: z.number().optional(),
});

export type Category = z.infer<typeof CategorySchema>;

export const GetAllCategoriesResponseSchema = z.object({
  success: z.boolean(),
  message: z.string(),
  data: z.array(CategorySchema),
});

export type GetAllCategoriesResponse = z.infer<typeof GetAllCategoriesResponseSchema>;

// Extended params for categories
export interface GetAllCategoriesParams extends PaginationParams, SortParams {
  isActive?: boolean;
}
