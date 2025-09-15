import { configureStore } from '@reduxjs/toolkit';
import cartSlice from './cart/slice';
import themeSlice from './theme';
import productsSlice from './products';

const store = configureStore({ 
    reducer: {cart: cartSlice, theme: themeSlice, products:productsSlice }
});

export default store;