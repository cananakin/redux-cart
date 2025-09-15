import { Fragment, useEffect } from 'react';
import Cart from './components/Cart/Cart';
import Layout from './components/Layout/Layout';
import Products from './components/Shop/Products';

import { useSelector, useDispatch } from 'react-redux';
import { sendCartData,fetchCartData } from './store/cart/actions';
import Notification from './components/Notification/Notification';


let isInitial = true;

function App() {
  const dispatch = useDispatch();
  const theme = useSelector(state => state.theme.showCart);
  const showNotification = useSelector(state => state.theme.showNotification);
  const cartItems = useSelector(state => state.cart);

  useEffect(() => {
    dispatch(fetchCartData());
  }, [dispatch])

  useEffect(() => {
  
    if(isInitial) {
      isInitial = false;
      return;
    }
    if(cartItems.changed) {
      dispatch(sendCartData(cartItems))

    }
    
  }, [cartItems, dispatch])
  return (
    <Fragment>
      <Notification {...showNotification} />
      <Layout>
        {(theme && cartItems.items.length > 0 ) && <Cart /> }
        <Products />
      </Layout>
    </Fragment>
  );
}

export default App;
