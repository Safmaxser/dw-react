import { useState, useEffect, useMemo } from 'react';
import { useAppDispatch, useAppSelector } from '../../core';
import { fetchItemById } from '../product';
import type { Shoe, CartItemEnriched } from '../../models';

export function useCartSync() {
  const dispatch = useAppDispatch();
  const { items: cartItems } = useAppSelector((state) => state.cart);
  
  const [freshProducts, setFreshProducts] = useState<Shoe[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [freshError, setFreshError] = useState(false);

  useEffect(() => {
    if (cartItems.length > 0) {
      const loadFreshData = async () => {
        setIsLoading(true);
        try {
          const promises = cartItems.map((item) => 
            dispatch(fetchItemById(item.id)).unwrap()
          );
          const results = await Promise.all(promises);
          setFreshProducts(results);
          setFreshError(false);
        } catch {
          setFreshError(true);
        } finally {
          setIsLoading(false);
        }
      };

      loadFreshData();
    }
    // Обновлять цены только при изменении количества товаров, чтобы избежать дополнительных вызовов API.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cartItems.length, dispatch]);

  const enrichedItems = useMemo<CartItemEnriched[]>(() => {
    return cartItems.map((cartItem) => {
      const actualProduct = freshProducts.find((p) => p.id === cartItem.id);
      return {
        ...cartItem,
        currentPrice: actualProduct ? actualProduct.price : cartItem.price,
        isPriceChanged: actualProduct ? actualProduct.price !== cartItem.price : false,
        existsInCatalog: !!actualProduct
      };
    });
  }, [cartItems, freshProducts]);

  const totalAmount = useMemo(() => {
    return enrichedItems.reduce((sum, item) => sum + item.currentPrice * item.quantity, 0);
  }, [enrichedItems]);

  return {
    enrichedItems,
    totalAmount,
    isLoading,
    freshError,
    isEmpty: cartItems.length === 0
  };
}
