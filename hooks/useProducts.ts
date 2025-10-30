import { useQuery } from '@tanstack/react-query';
import { productAPI } from '../service/api';

export const useProducts = () => {
  return useQuery({
    queryKey: ['products'],
    queryFn: () => productAPI.getProducts(),
    staleTime: 1000 * 60 * 5, // Cache for 5 minutes
  });
};

export const useProduct = (id: number) => {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => productAPI.getProductById(id),
    enabled: !!id,
  });
};