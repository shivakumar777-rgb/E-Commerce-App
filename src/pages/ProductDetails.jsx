// React + Router hooks
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
// API helper
import { getProductById } from '../api/productService';
// Cart action
import { useCart } from '../context/CartContext';

const ProductDetails = () => {
  // Read :id from URL
  const { id } = useParams();
  // Local product state
  const [product, setProduct] = useState(null);
  // Loading state
  const [loading, setLoading] = useState(true);
  // Error state
  const [error, setError] = useState('');
  // Access cart actions
  const { addToCart } = useCart();

  // Fetch single product whenever id changes
  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const data = await getProductById(id); // GET by id
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) return <div style={{ padding: '2rem' }}>Loading...</div>;
  if (error) return <div style={{ padding: '2rem', color: 'red' }}>{error}</div>;
  if (!product) return null; // Safety check

  return (
    <div style={{ padding: '2rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
      {/* Left column: image */}
      <div style={{ textAlign: 'center' }}>
        <img src={product.image} alt={product.title} style={{ maxWidth: '300px', objectFit: 'contain' }} />
      </div>
      {/* Right column: details */}
      <div>
        <h2>{product.title}</h2>
        <p style={{ color: '#555' }}>{product.category}</p>
        <h3 style={{ color: '#b12704' }}>${product.price}</h3>
        <p>{product.description}</p>
        {/* Add to Cart button */}
        <button
          onClick={() => addToCart({ id: product.id, title: product.title, price: product.price, image: product.image }, 1)}
          className="btn"
          style={{ background: '#131921', color: '#fff', padding: '10px 14px', border: 'none', borderRadius: 6, cursor: 'pointer' }}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductDetails;
