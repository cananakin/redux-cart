import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    products: [
        {
            id: 1,
            title: 'Test',
            description: 'This is a first product - amazing!',
            price: 6
        },
         {
            id: 2,
            title: 'Test',
            description: 'This is a second product - amazing!',
            price: 8
        }
    ]
}
const productsSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {

    }
});

export const productsAction = productsSlice.actions;
export default productsSlice.reducer;