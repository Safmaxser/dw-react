import apiClient from './apiClient';
import type { OrderRequest, FetchOptions } from '../models';

export const placeOrder = async (orderData: OrderRequest, options?: FetchOptions): Promise<void> => {
  await apiClient.post('/order', orderData, { signal: options?.signal });
};
