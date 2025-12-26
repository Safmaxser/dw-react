import type { PayloadAction } from '@reduxjs/toolkit';
import { createAppSlice } from '../../core/createAppSlice';
import type { RootState } from '../../core';
import type { CartItem, OrderItemRequest, OrderOwner } from '../../models';
import * as orderService from '../../api/orderService';
import { getErrorPayload } from '../../utils';
import { fetchItemById } from '../product';

interface CartState {
  items: CartItem[];
  isOrderLoading: boolean;
  orderError: string | null;
  orderSuccess: boolean;
}

const initialState: CartState = {
  items: [],
  isOrderLoading: false,
  orderError: null,
  orderSuccess: false,
};

export const cartSlice = createAppSlice({
  name: 'cart',
  initialState,
  reducers: (create) => ({
    addToCart: create.reducer((state, action: PayloadAction<CartItem>) => {
      const existingItem = state.items.find(
        (item) => item.id === action.payload.id && item.size === action.payload.size
      );
      if (existingItem) {
        existingItem.quantity += action.payload.quantity;
      } else {
        state.items.push(action.payload);
      }
    }),
    removeFromCart: create.reducer((state, action: PayloadAction<{ id: number; size: string }>) => {
      state.items = state.items.filter(
        (item) => !(item.id === action.payload.id && item.size === action.payload.size)
      );
    }),
    clearCart: create.reducer((state) => {
      state.items = [];
    }),
    resetOrderFlags: create.reducer((state) => {
      state.orderSuccess = false;
      state.orderError = null;
      state.isOrderLoading = false;
    }),
    submitOrder: create.asyncThunk(
      async (owner: OrderOwner, { getState, rejectWithValue, dispatch, signal }) => {
        try {
          const state = getState() as RootState;
          const { items: cartItems } = state.cart;
          
          if (cartItems.length === 0) return rejectWithValue('Корзина пуста');

          const fetchPromises = cartItems.map((item) =>
            dispatch(fetchItemById(item.id)).unwrap()
          );

          const freshProducts = await Promise.all(fetchPromises).catch(() => {
            throw new Error('Не удалось получить актуальные данные о товарах.');
          });

          const itemsToSubmit: OrderItemRequest[] = cartItems.map((cartItem) => {
            const actualProduct = freshProducts.find((p) => p.id === cartItem.id);
            if (!actualProduct) throw new Error(`Товар "${cartItem.title}" не найден.`);

            return {
              id: cartItem.id,
              price: actualProduct.price,
              count: cartItem.quantity,
            };
          });

          await orderService.placeOrder({ owner, items: itemsToSubmit }, { signal });
        } catch (error: unknown) {
          if (error instanceof Error && error.name === 'AbortError') {
            return rejectWithValue(null);
          }
          throw error;
        }
      },
      {
        pending: (state) => {
          state.isOrderLoading = true;
          state.orderError = null;
          state.orderSuccess = false;
        },
        fulfilled: (state) => {
          state.items = [];
          state.orderSuccess = true;
        },
        rejected: (state, action) => {
          state.orderError = getErrorPayload(action);
        },
        settled: (state) => {
          state.isOrderLoading = false;
        }
      }
    ),
  }),
});

export const selectCartTotalQuantity = (state: RootState) => 
  state.cart.items.reduce((total, item) => total + item.quantity, 0);
export const { addToCart, removeFromCart, clearCart, resetOrderFlags, submitOrder } = cartSlice.actions;
export default cartSlice.reducer;
