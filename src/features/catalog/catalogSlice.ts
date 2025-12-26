import { createEntityAdapter, type PayloadAction } from '@reduxjs/toolkit';
import { createAppSlice } from '../../core/createAppSlice';
import type { Shoe, Category } from '../../models';
import * as catalogService from '../../api/catalogService';
import { getErrorPayload } from '../../utils';

const shoesAdapter = createEntityAdapter<Shoe>();

interface CatalogState extends ReturnType<typeof shoesAdapter.getInitialState> {
  categories: Category[];
  isLoading: boolean;
  isMoreLoading: boolean;
  isCategoriesLoading: boolean;
  selectedCategoryId: number;
  searchQuery: string;
  offset: number;
  hasMore: boolean;
  itemsError: string | null;
  categoriesError: string | null;
}

const ITEMS_PER_PAGE = 6;

const initialState: CatalogState = shoesAdapter.getInitialState({
  categories: [],
  isLoading: false,
  isMoreLoading: false,
  isCategoriesLoading: false,
  selectedCategoryId: 0,
  searchQuery: '',
  offset: 0,
  hasMore: true,
  itemsError: null,
  categoriesError: null,
});

export const catalogSlice = createAppSlice({
  name: 'catalog',
  initialState,
  reducers: (create) => ({
    setCategory: create.reducer((state, { payload }: PayloadAction<number>) => {
      state.selectedCategoryId = payload;
    }),
    setSearchQuery: create.reducer((state, { payload }: PayloadAction<string>) => {
      state.searchQuery = payload;
    }),
    fetchCategories: create.asyncThunk(
      async (_, { signal }) => {        
        const data = await catalogService.fetchCategories({ signal });
        return [{ id: 0, title: 'Все' }, ...data];
      },
      {
        pending: (state) => {
          state.isCategoriesLoading = true;
          state.categoriesError = null;
        },
        fulfilled: (state, action) => {
          state.categories = action.payload;
        },
        rejected: (state, action) => {
          state.categoriesError = getErrorPayload(action);
        },
        settled: (state) => {
          state.isCategoriesLoading = false;
        },
      }
    ),
    fetchItems: create.asyncThunk(
      async ({
        clearItems = false,
        useSearch = true
      }: {
        clearItems?: boolean,
        useSearch?: boolean
      } = {}, { getState, signal }) => { 
        const { catalog } = getState() as { catalog: CatalogState };
        const offset = clearItems ? 0 : catalog.offset;
        const searchQuery = useSearch ? catalog.searchQuery : '';

        return await catalogService.fetchItems(
          catalog.selectedCategoryId, 
          offset,
          searchQuery,
          { signal }
        );
      },
      {
        pending: (state, action) => {
          const isResetting = action.meta.arg?.clearItems;
          if (isResetting) {
            shoesAdapter.removeAll(state);
            state.offset = 0;
            state.hasMore = true;
            state.isLoading = true;
          } else {
            state.isMoreLoading = true;
          }
          state.itemsError = null;
        },
        fulfilled: (state, action) => {          
          const items = action.payload;
          state.hasMore = items.length >= ITEMS_PER_PAGE;

          const isResetting = action.meta.arg?.clearItems;
          if (isResetting) {
            shoesAdapter.setAll(state, items);
            state.offset = items.length;
          } else {
            shoesAdapter.addMany(state, items);
            state.offset += items.length;
          }
        },
        rejected: (state, action) => {
          state.itemsError = getErrorPayload(action);
        },
        settled: (state) => {
          state.isLoading = false;
          state.isMoreLoading = false;
        },
      }
    ),
  }),
});

export const shoesSelectors = shoesAdapter.getSelectors(
  (state: { catalog: CatalogState }) => state.catalog
);

export const { setCategory, setSearchQuery, fetchCategories, fetchItems } = catalogSlice.actions;
