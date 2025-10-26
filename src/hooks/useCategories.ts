import { useQuery } from "@tanstack/react-query";
import { getCategories, Category, GetAllCategoriesParams } from "@/api";

export const useCategories = (params?: GetAllCategoriesParams) => {
  return useQuery<Category[], Error>({
    queryKey: ["categories", params],
    queryFn: () => getCategories(params),
    staleTime: 1000 * 60 * 10, // 10 minutes
    retry: 3,
  });
};
