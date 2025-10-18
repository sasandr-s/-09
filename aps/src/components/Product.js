import React from 'react'
import './Product.css';

function Product({name, category, price}) {
  return (
    <div className='Product'>
         <div>{name}</div>
         <h1>{category}</h1>
         <button>{price}</button>
    </div>
  );
}

export default Product;    