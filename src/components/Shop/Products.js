import ProductItem from './ProductItem';
import classes from './Products.module.css';
import { useSelector } from 'react-redux';

const Products = (props) => {
  
  const products = useSelector(state => state.products.products);

  let items = null;
  if(products.length > 0) {
    items = products.map((item, i) => <ProductItem key={i} {...item}/>)
  }
  return (
    <section className={classes.products}>
      <h2>Buy your favorite products</h2>
      <ul>
        { items  }
      </ul>
    </section>
  );
};

export default Products;
