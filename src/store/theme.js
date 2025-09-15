import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    showCart: false,
    showNotification: null
};

const themeSlice = createSlice({
    name: 'theme',
    initialState,
    reducers: {
        toggleCart(state) {
            state.showCart = !state.showCart
        },
        showNotification(state, action) {
            state.showNotification = action.payload;
        }
    }
});

export const themeActions = themeSlice.actions;
export default themeSlice.reducer;