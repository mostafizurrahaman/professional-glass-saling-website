import axiosInstance from "@/configs/axios";
import { 
  GetAllTestimonialsResponse, 
  Testimonial, 
  GetAllTestimonialsParams 
} from "./types";

export const getAllTestimonials = async (
  params?: GetAllTestimonialsParams
): Promise<GetAllTestimonialsResponse> => {
  const searchParams = new URLSearchParams();
  
  if (params) {
    if (params.page) searchParams.append('page', params.page.toString());
    if (params.limit) searchParams.append('limit', params.limit.toString());
    if (params.sortBy) searchParams.append('sortBy', params.sortBy);
    if (params.sortOrder) searchParams.append('sortOrder', params.sortOrder);
    if (params.isActive !== undefined) searchParams.append('isActive', params.isActive.toString());
    if (params.rating !== undefined) searchParams.append('rating', params.rating.toString());
  }
  
  const url = searchParams.toString() 
    ? `/get-all-testimonials?${searchParams.toString()}`
    : "/get-all-testimonials";
    
  const response = await axiosInstance.get<GetAllTestimonialsResponse>(url);
  return response.data;
};

export const getTestimonials = async (
  params?: GetAllTestimonialsParams
): Promise<Testimonial[]> => {
  const response = await getAllTestimonials(params);
  return response.data || [];
};
