import type { PayloadAction } from '@reduxjs/toolkit';
import { createAppSlice } from '../../core/createAppSlice';
import type { OrderOwner } from '../../models';

const initialState: OrderOwner = {
  phone: '',
  address: '',
};

export const userSlice = createAppSlice({
  name: 'user',
  initialState,
  reducers: (create) => ({
    setUserData: create.reducer((state, action: PayloadAction<Partial<OrderOwner>>) => {
      return { ...state, ...action.payload };
    }),
    resetUserData: create.reducer(() => initialState),
  }),
});

export const { setUserData, resetUserData } = userSlice.actions;
export default userSlice.reducer;
