import classes from './CartButton.module.css';
import { themeActions } from '../../store/theme';
import { useSelector, useDispatch } from 'react-redux';


const CartButton = (props) => {
  const cart = useSelector(state => state.cart.items);
  const dispatch = useDispatch();
  
  const toggleCartHandler = (e) => {
    e.preventDefault();
    console.log(1);
    
    dispatch(themeActions.toggleCart());
  }
  let getTotalItems = null;
  if(cart.length > 0){
    getTotalItems = cart.reduce((sum, item) => sum + item.quantity,0);
  }
   
  return (
    <button 
      disabled={cart.length === 0}  
      onClick={toggleCartHandler} className={classes.button}
    >
      <span>My Cart</span>
      <span className={classes.badge}>{getTotalItems}</span>
    </button>
  );
};

export default CartButton;
