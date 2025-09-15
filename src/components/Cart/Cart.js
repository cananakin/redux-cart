import Card from '../UI/Card';
import classes from './Cart.module.css';
import CartItem from './CartItem';
import { useSelector } from 'react-redux';

const Cart = (props) => {

  const cart = useSelector(state => state.cart.items);
  console.log(cart);
  
  let items = null; 
  if( cart.length > 0 ) {
    items = cart.map((item, i) =>  
      <CartItem
        key={i}
        item={{ id: item.id, title: item.title, quantity: item.quantity, total: item.quantity*item.price, price: item.price }}
    />);
  }
  
  return (
    <Card className={classes.cart}>
      <h2>Your Shopping Cart</h2>
      <ul>
        {items}
      </ul>
    </Card>
  );
};

export default Cart;
