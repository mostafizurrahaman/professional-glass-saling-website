import { z } from "zod";

export const ImageSchema = z.object({
  url: z.string(),
  alt: z.string().optional(),
  public_id: z.string().optional(),
  size: z.number().optional(),
  format: z.string().optional(),
});

export type Image = z.infer<typeof ImageSchema>;

export const SliderSchema = z.object({
  id: z.string(),
  title: z.string(),
  subtitle: z.string().optional(),
  description: z.string().optional(),
  image: z.union([z.string(), ImageSchema]),
  buttonText: z.string().optional(),
  buttonUrl: z.string().optional(), // Changed from buttonLink to buttonUrl to match backend
  buttonLink: z.string().optional(), // Keep both for backward compatibility
  isActive: z.boolean().default(true),
  order: z.number(),
});

export type Slider = z.infer<typeof SliderSchema>;

export const GetAllSlidersResponseSchema = z.object({
  success: z.boolean(),
  message: z.string(),
  data: z.array(SliderSchema),
});

// Helper function to extract image URL
export const getImageUrl = (image: string | Image): string => {
  if (typeof image === 'string') {
    return image;
  }
  return image.url;
};

export const getButtonUrl = (slider: Slider): string => {
  return slider.buttonUrl || slider.buttonLink || "/contact";
};

export type GetAllSlidersResponse = z.infer<typeof GetAllSlidersResponseSchema>;

// Pagination and sorting types
export interface PaginationParams {
  page?: number;
  limit?: number;
}

export interface SortParams {
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface GetAllSlidersParams extends PaginationParams, SortParams {
  isActive?: boolean;
}
