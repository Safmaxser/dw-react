import { createAppSlice } from '../../core/createAppSlice';
import type { ShoeDetails } from '../../models';
import * as catalogService from '../../api/catalogService';
import { getErrorPayload } from '../../utils';

interface TopSalesState {
  item: ShoeDetails | null;
  isLoading: boolean;
  itemError: string | null;
}

const initialState: TopSalesState = {
  item: null,
  isLoading: false,
  itemError: null,
};

export const productSlice = createAppSlice({
  name: 'product',
  initialState,
  reducers: (create) => ({
    fetchItemById: create.asyncThunk(
      async (id: number, { signal }) => {
        return await catalogService.fetchItemById(id, { signal });
      },
      {
        pending: (state) => {
          state.item = null;
          state.isLoading = true;
          state.itemError = null;
        },
        fulfilled: (state, action) => {   
          state.item = action.payload;
        },
        rejected: (state, action) => {
          state.itemError = getErrorPayload(action);
        },
        settled: (state) => {
          state.isLoading = false;
        },
      }
    ),
  }),
});

export const { fetchItemById } = productSlice.actions;
