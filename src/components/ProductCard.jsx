
import React from 'react'
import { useCart } from '../context/CartContext'
import { Link } from 'react-router-dom';
import './ProductCard.css'


//ProductCard shows a single product as a styled card
const ProductCard = ({product,onDelete,isDeleting}) => {
    //get addtoCart action from cart context
    const {addToCart}=useCart();

  return (
    <div className='product-card'>
        <img src={product.image} alt={product.title} />

        <h3 title={product.title}>{product.title}</h3>

        <p className='price'>${product.price}</p>

        {/* action buttons group */}
        <div className='buttons'>
            {/* view details navigations to /products/:id */}
            <Link to={`/products/${product.id}`} className='btn'>View</Link>

            <Link to={`/products/edit/${product.id}`} className='btn edit'>Edit</Link>
        
            <button onClick={()=>onDelete(product.id)} className='btn delete' disabled={isDeleting}>
                {isDeleting ? 'Deleting...' : 'Delete'}
            </button>
        
            <button 
            className='btn cart'
            onClick={()=>addToCart({id:product.id,title:product.title,price:product.price,image:product.image}, 1)}>
                Add to Cart
            </button>
        </div>
    </div>
  )
}

export default ProductCard;