import apiClient from './apiClient';
import type { Shoe, ShoeDetails, Category, FetchOptions } from '../models';

export const fetchItems = async (
  categoryId?: number,
  offset?: number,
  filters?: string,
  options?: FetchOptions
): Promise<Shoe[]> => {
  const params = new URLSearchParams();
  if (categoryId && categoryId > 0) params.append('categoryId', categoryId.toString());
  if (offset) params.append('offset', offset.toString());
  if (filters) params.append('q', filters);
  const queryString = params.toString();
  const url = queryString ? `/items?${queryString}` : '/items';
  const response = await apiClient.get<Shoe[]>(url, { signal: options?.signal });
  return response.data;
};

export const fetchCategories = async (options?: FetchOptions): Promise<Category[]> => {
  const response = await apiClient.get<Category[]>('/categories', { signal: options?.signal });
  return response.data;
};

export const fetchTopSales = async (options?: FetchOptions): Promise<Shoe[]> => {
  const response = await apiClient.get<Shoe[]>('/top-sales', { signal: options?.signal });
  return response.data;
};

export const fetchItemById = async (id: number, options?: FetchOptions): Promise<ShoeDetails> => {
  const response = await apiClient.get<ShoeDetails>(`/items/${id}`, { signal: options?.signal });
  return response.data;
};
