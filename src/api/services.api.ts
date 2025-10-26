import axiosInstance from "@/configs/axios";
import { 
  GetAllServicesByCategoriesResponse, 
  Service, 
  Category, 
  GetAllServicesByCategoriesParams 
} from "./types";

export const getAllServicesByCategories = async (
  params?: GetAllServicesByCategoriesParams
): Promise<GetAllServicesByCategoriesResponse[]> => {
  const searchParams = new URLSearchParams();
  
  if (params) {
    if (params.categoryId) {
      const url = `/get-all-services-by-categories/${params.categoryId}`;
      if (params.page) searchParams.append('page', params.page.toString());
      if (params.limit) searchParams.append('limit', params.limit.toString());
      if (params.sortBy) searchParams.append('sortBy', params.sortBy);
      if (params.sortOrder) searchParams.append('sortOrder', params.sortOrder);
      if (params.isActive !== undefined) searchParams.append('isActive', params.isActive.toString());
      if (params.featured !== undefined) searchParams.append('featured', params.featured.toString());
      
      const finalUrl = searchParams.toString() 
        ? `${url}?${searchParams.toString()}`
        : url;
        
      const response = await axiosInstance.get<{ success: boolean; data: GetAllServicesByCategoriesResponse[] }>(finalUrl);
      return response.data.data;
    }
  }
  
  const url = "/get-all-services-by-categories";
  if (params) {
    if (params.page) searchParams.append('page', params.page.toString());
    if (params.limit) searchParams.append('limit', params.limit.toString());
    if (params.sortBy) searchParams.append('sortBy', params.sortBy);
    if (params.sortOrder) searchParams.append('sortOrder', params.sortOrder);
    if (params.isActive !== undefined) searchParams.append('isActive', params.isActive.toString());
    if (params.featured !== undefined) searchParams.append('featured', params.featured.toString());
  }
  
  const finalUrl = searchParams.toString() 
    ? `${url}?${searchParams.toString()}`
    : url;
    
  const response = await axiosInstance.get<{ success: boolean; data: GetAllServicesByCategoriesResponse[] }>(finalUrl);
  return response.data.data;
};

export const getServicesByCategory = async (
  params?: GetAllServicesByCategoriesParams
): Promise<{ category: Category; services: Service[] }[]> => {
  const response = await getAllServicesByCategories(params);
  return response;
};
