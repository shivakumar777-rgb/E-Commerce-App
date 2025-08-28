
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Navbar.css'

const Navbar = () => {
    //access itemCount from cart state
    const {itemCount}=useCart();

    const [query,setQuery]=useState('');
    const [category, setCategory] = useState('all');

    //Navigation helper to route 
    const navigate=useNavigate();

    //when submitting search ,go to products page and pass query via url
    const onSearch=(e)=>{
        e.preventDefault(); //prvent default form submit
       //navigate to /products with query and optional category
        const params = new URLSearchParams();
        if (query.trim()) params.set('q', query.trim());
        if (category && category !== 'all') params.set('cat', category);
        const qs = params.toString();
        navigate(`/products${qs ? `?${qs}` : ''}`);
    };
  return (
     <nav className='navbar'>
        {/* logo navigation to home */}
        <Link to="/" className='logo'>ShopZone</Link>

        {/* search form similar to amazon style */}
        <form action="" className='search-bar' onSubmit={onSearch}>
          <select value={category} onChange={(e)=>setCategory(e.target.value)} aria-label="Select category">
            <option value="all">All</option>
            <option value="electronics">Electronics</option>
            <option value="jewelery">Jewelery</option>
            <option value="men's clothing">Men's clothing</option>
            <option value="women's clothing">Women's clothing</option>
          </select>
          <input type="text" 
            placeholder='Search products...'
            value={query}
            onChange={(e)=>setQuery(e.target.value)}
          />
          <button type='submit' title="Search">
            🔍
          </button>
        </form>

        {/* Navigation links */}
        <div className='nav-links'>
            <Link to="/products">Products</Link>
            <Link to="/products/add">Add Product</Link>

            {/* cart link with badge*/}
            <Link to="/cart" className='cart-link'>
            🛒Cart 
            {itemCount>0 && <span className="badge">{itemCount}</span>}
            </Link>
        </div>
     </nav>
  )
}

export default Navbar