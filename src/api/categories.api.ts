import axiosInstance from "@/configs/axios";
import { 
  GetAllCategoriesResponse, 
  Category, 
  GetAllCategoriesParams 
} from "./types";

export const getAllCategories = async (
  params?: GetAllCategoriesParams
): Promise<GetAllCategoriesResponse> => {
  const searchParams = new URLSearchParams();
  
  if (params) {
    if (params.page) searchParams.append('page', params.page.toString());
    if (params.limit) searchParams.append('limit', params.limit.toString());
    if (params.sortBy) searchParams.append('sortBy', params.sortBy);
    if (params.sortOrder) searchParams.append('sortOrder', params.sortOrder);
    if (params.isActive !== undefined) searchParams.append('isActive', params.isActive.toString());
  }
  
  const url = searchParams.toString() 
    ? `/get-all-categories?${searchParams.toString()}`
    : "/get-all-categories";
    
  const response = await axiosInstance.get<GetAllCategoriesResponse>(url);
  return response.data;
};

export const getCategories = async (
  params?: GetAllCategoriesParams
): Promise<Category[]> => {
  const response = await getAllCategories(params);
  return response.data || [];
};
