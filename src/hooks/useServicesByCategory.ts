import { useQuery } from "@tanstack/react-query";
import { 
  getServicesByCategory, 
  Service, 
  Category, 
  GetAllServicesByCategoriesParams 
} from "@/api";

export const useServicesByCategory = (params?: GetAllServicesByCategoriesParams) => {
  return useQuery<{ category: Category; services: Service[] }[], Error>({
    queryKey: ["services", "category", params],
    queryFn: () => getServicesByCategory(params),
    staleTime: 1000 * 60 * 5, // 5 minutes
    retry: 3,
    enabled: true,
  });
};
