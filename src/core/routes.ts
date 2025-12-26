import { generatePath } from 'react-router';

export const HOME_ROUTE = '/' as const;
export const CATALOG_ROUTE = '/catalog' as const;
export const CATALOG_ID_ROUTE = '/catalog/:id' as const; 
export const ABOUT_ROUTE = '/about' as const;
export const CONTACTS_ROUTE = '/contacts' as const;
export const CART_ROUTE = '/cart' as const;
export const NOT_FOUND_ROUTE = '*' as const;
export const catalogIdRoute = (id: string) => generatePath(CATALOG_ID_ROUTE, { id });
