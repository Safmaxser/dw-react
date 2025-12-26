export interface ShoeSize {
  size: string;
  available: boolean;
}

export interface Shoe {
  id: number;
  category: number;
  title: string;
  price: number;
  images: string[];
}

export type ShoeDetails = Shoe & {
  sku: string;
  manufacturer: string;
  color: string;
  material: string;
  season: string;
  reason: string;
  sizes: ShoeSize[];
};
