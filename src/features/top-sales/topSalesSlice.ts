import { createAppSlice } from '../../core/createAppSlice';
import type { Shoe } from '../../models';
import * as catalogService from '../../api/catalogService';
import { getErrorPayload } from '../../utils';

interface TopSalesState {
  items: Shoe[];
  isLoading: boolean;
  itemsError: string | null;
}

const initialState: TopSalesState = {
  items: [],
  isLoading: false,
  itemsError: null,
};

export const topSalesSlice = createAppSlice({
  name: 'topSales',
  initialState,
  reducers: (create) => ({
    fetchItems: create.asyncThunk(
      async (_, { signal }) => {
        return await catalogService.fetchTopSales({ signal });
      },
      {
        pending: (state) => {
          state.isLoading = true;
          state.itemsError = null;
        },
        fulfilled: (state, action) => {   
          state.items = action.payload;
        },
        rejected: (state, action) => {
          state.itemsError = getErrorPayload(action);
        },
        settled: (state) => {
          state.isLoading = false;
        },
      }
    ),
  }),
});

export const { fetchItems } = topSalesSlice.actions;
