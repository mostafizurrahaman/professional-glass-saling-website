import axiosInstance from "@/configs/axios";
import { 
  GetAllServicesResponse,
  GetAllServicesByCategoriesResponse, 
  Service, 
  Category, 
  GetAllServicesByCategoriesParams 
} from "./types";

export const getAllServicesByCategories = async (
  params?: GetAllServicesByCategoriesParams
): Promise<{ category: Category; services: Service[] }[]> => {
  const searchParams = new URLSearchParams();
  
  if (params) {
    if (params.page) searchParams.append('page', params.page.toString());
    if (params.limit) searchParams.append('limit', params.limit.toString());
    if (params.sortBy) searchParams.append('sortBy', 'categoryId');
    if (params.sortOrder) searchParams.append('sortOrder', 'asc');
    if (params.categoryId) searchParams.append('categoryId', params.categoryId);
    if (params.isActive !== undefined) searchParams.append('isActive', params.isActive.toString());
  }
  
  const url = searchParams.toString() 
    ? `/services?${searchParams.toString()}`
    : "/services";
    
  const response = await axiosInstance.get<GetAllServicesResponse>(url);
  
  // Group services by category
  const groupedServices: { [key: string]: Service[] } = {};
  response.data.data.forEach((service: Service) => {
    const categoryId = service.parentCategoryId;
    if (!groupedServices[categoryId]) {
      groupedServices[categoryId] = [];
    }
    groupedServices[categoryId].push(service);
  });
  
  // Convert to the expected format
  const result = Object.entries(groupedServices).map(([categoryId, services]) => ({
    category: {
      id: categoryId,
      name: "Category", // Would need actual category data - this is a limitation
      tagline: "",
      description: "",
      isPremium: false,
      isRepairingService: false,
      isActive: true,
      sortOrder: 0,
      isShowHome: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    services,
  }));
  
  return result;
};

export const getServicesByCategory = async (
  params?: GetAllServicesByCategoriesParams
): Promise<{ category: Category; services: Service[] }[]> => {
  const response = await getAllServicesByCategories(params);
  return response;
};
