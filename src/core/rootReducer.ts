import { combineReducers } from '@reduxjs/toolkit';
import { persistReducer } from 'redux-persist';
import { encryptTransform } from 'redux-persist-transform-encrypt';
import storage from 'redux-persist/lib/storage';
import sessionStorage from 'redux-persist/lib/storage/session';
import { topSalesSlice } from '../features/top-sales/topSalesSlice';
import { catalogSlice } from '../features/catalog/catalogSlice';
import { productSlice } from '../features/product/productSlice';
import { cartSlice } from '../features/cart/cartSlice';
import { userSlice } from '../features/user/userSlice';

const encryptor = encryptTransform({
  secretKey: import.meta.env.VITE_ENCRYPT_KEY,
  onError: (error) => {
    console.error('Ошибка шифрования/дешифровки данных:', error);
  },
});

const rootReducer = combineReducers({
  [topSalesSlice.name]: topSalesSlice.reducer,
  [catalogSlice.name]: catalogSlice.reducer,
  [productSlice.name]: productSlice.reducer,
  [cartSlice.name]: persistReducer({
    key: 'cart',
    storage,
    whitelist: ['items'],
    transforms: [encryptor],
  }, cartSlice.reducer),
  [userSlice.name]: persistReducer({
    key: 'user',
    storage: sessionStorage,
    transforms: [encryptor],
  }, userSlice.reducer),
});

export default rootReducer;
