export interface CartItem {
  id: number;
  title: string;
  size: string;
  price: number;
  quantity: number;
}

export type CartItemEnriched = CartItem & {
  currentPrice: number,
  isPriceChanged: boolean,
  existsInCatalog: boolean,
};
