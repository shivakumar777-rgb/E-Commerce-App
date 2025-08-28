// React + Router imports
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
// API helpers
import { getProductById, updateProduct } from '../api/productService';

const EditProduct = () => {
  // Read id from URL
  const { id } = useParams();
  // Local form state
  const [product, setProduct] = useState({ title: '', price: '', description: '', image: '', category: '' });
  // Navigation helper
  const navigate = useNavigate();
  // Loading state while we fetch existing data
  const [loading, setLoading] = useState(true);
  // Error state
  const [error, setError] = useState('');

  // Load current product on mount or when id changes
  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const data = await getProductById(id); // GET one
        // Initialize form from API data
        setProduct({
          title: data.title || '',
          price: data.price || '',
          description: data.description || '',
          image: data.image || '',
          category: data.category || '',
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  // Generic change handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct((prev) => ({ ...prev, [name]: value }));
  };

  // Submit handler performs PUT update
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...product, price: Number(product.price) };
      await updateProduct(id, payload); // PUT update
      navigate('/products'); // Navigate back
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) return <div style={{ padding: '2rem' }}>Loading...</div>;
  if (error) return <div style={{ padding: '2rem', color: 'red' }}>{error}</div>;

  return (
    <div className="form-container">
      <h2>Edit Product</h2>
      <form onSubmit={handleSubmit}>
        <input name="title" value={product.title} onChange={handleChange} required />
        <input name="price" type="number" step="0.01" value={product.price} onChange={handleChange} required />
        <input name="image" value={product.image} onChange={handleChange} required />
        <input name="category" value={product.category} onChange={handleChange} />
        <textarea name="description" rows="4" value={product.description} onChange={handleChange} required />
        <button type="submit">Update</button>
      </form>
    </div>
  );
};

export default EditProduct;
