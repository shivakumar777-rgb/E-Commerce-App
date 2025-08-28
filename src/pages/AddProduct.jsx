// React hooks
import React, { useState } from 'react';
// API helper
import { createProduct } from '../api/productService';
// For redirect after successful create
import { useNavigate } from 'react-router-dom';

const AddProduct = () => {
  // Local form state with defaults
  const [product, setProduct] = useState({
    title: '',
    price: '',
    description: '',
    image: '',
    category: 'electronics',
  });
  // Programmatic navigation
  const navigate = useNavigate();

  // Generic change handler updates field by name
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct((prev) => ({ ...prev, [name]: value }));
  };

  // Submit handler performs POST then navigates
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent default form reload
    try {
      // Convert price to number to be safe
      const payload = { ...product, price: Number(product.price) };
      await createProduct(payload); // POST create
      navigate('/products'); // Go back to list
    } catch (err) {
      alert(err.message); // Simple error feedback
    }
  };

  return (
    <div className="form-container">
      <h2>Add Product</h2>
      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Title" value={product.title} onChange={handleChange} required />
        <input name="price" placeholder="Price" value={product.price} onChange={handleChange} type="number" step="0.01" required />
        <input name="image" placeholder="Image URL" value={product.image} onChange={handleChange} required />
        <input name="category" placeholder="Category" value={product.category} onChange={handleChange} />
        <textarea name="description" placeholder="Description" value={product.description} onChange={handleChange} rows="4" required />
        <button type="submit">Add</button>
      </form>
    </div>
  );
};

export default AddProduct;
