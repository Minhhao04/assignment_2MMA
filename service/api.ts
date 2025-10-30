import axios from 'axios';
import { Product } from '../types/product';

const BASE_URL = 'https://fakestoreapi.com';

export const productAPI = {
  getProducts: async (limit: number = 20, page: number = 1) => {
    const response = await axios.get<Product[]>(
      `${BASE_URL}/products?limit=${limit}`
    );
    return response.data;
  },
  
  getProductById: async (id: number) => {
    const response = await axios.get<Product>(`${BASE_URL}/products/${id}`);
    return response.data;
  },
  
  getCategories: async () => {
    const response = await axios.get<string[]>(`${BASE_URL}/products/categories`);
    return response.data;
  },
  
  getProductsByCategory: async (category: string) => {
    const response = await axios.get<Product[]>(
      `${BASE_URL}/products/category/${category}`
    );
    return response.data;
  }
};