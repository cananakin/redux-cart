import { createSlice } from '@reduxjs/toolkit';

const initialCartState =  {
    items: [],
    changed: false
}
const cartSlice = createSlice({
    name: 'cart',
    initialState: initialCartState,
    reducers: {
        replaceCart(state, action){
            state.items = action.payload.items
        },
        addItem(state, action) {
            // one way
            // const checkItem = state.items.findIndex((item) => item.id === action.payload.id);
            // if(checkItem !== -1){
            //     state.items[checkItem] = {...action.payload, quantity: state.items[checkItem].quantity+1};
            //     state.items = [...state.items];
            // } else {
            //     state.items = [...state.items, {...action.payload, quantity: 1}];
            // }

            // another way
            state.changed = true;
            const newItem = action.payload;
            const existingItem = state.items.find((item) => item.id === newItem.id);
            if(!existingItem) {
                state.items = [...state.items, {...newItem, quantity: 1}];
            } else {
                existingItem.quantity++;
            }
        },
        removeItem(state, action) {
            const id = action.payload.id;
            const existingItem = state.items.find((item) => item.id === id);
            state.changed = true;
            if(existingItem.quantity === 1){
                state.items = state.items.filter((item) => item.id !== id);
            } else {
                existingItem.quantity--;
                
            }

        }
    }
});


export const cartActions = cartSlice.actions;
export default cartSlice.reducer;