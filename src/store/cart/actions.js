import { themeActions } from '../theme';
import { cartActions } from './slice';

export const fetchCartData = () => {
    return async (dispatch) => {
        const requestData = async () => {
            const response = await fetch('https://redux-cart-fcda7-default-rtdb.europe-west1.firebasedatabase.app/cart.json');

            if(!response.ok) {
                throw new Error('Sending cart data failed.');
            }

            const data = response.json();

            return data;
        }
        try {
            const cartData = await requestData();
            if(cartData.length) {
                dispatch(cartActions.replaceCart(cartData));
            }
        } catch (error) {
             dispatch(themeActions.showNotification({
                title:'Error',
                message: error,
                status:'error'
            }))
        }
    }
}


export const sendCartData = (cartItems) => {

    return async (dispatch) => {
        const requestData = async () => {
            dispatch(themeActions.showNotification({
                title:'Sending..',
                message: 'Sending cart data!',
                status:'pending'
            }))
            const response = await fetch('https://redux-cart-fcda7-default-rtdb.europe-west1.firebasedatabase.app/cart.json',{ method: 'PUT', body: 
                JSON.stringify( cartItems)
            }, );

            if(!response.ok) {
                throw new Error('Sending cart data failed.');
            }
        }
        try {
            await requestData();
            dispatch(themeActions.showNotification({
                title:'Success!',
                message: 'Sent cart data successfully!',
                status:'success'
            }));
        } catch (error) {
             dispatch(themeActions.showNotification({
                title:'Error',
                message: error,
                status:'error'
            }))
        }

        
    }
 

}
