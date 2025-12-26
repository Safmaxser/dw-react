export interface OrderOwner {
  phone: string;
  address: string;
}

export interface OrderItemRequest {
  id: number;
  price: number;
  count: number;
}

export interface OrderRequest {
  owner: OrderOwner;
  items: OrderItemRequest[];
}
