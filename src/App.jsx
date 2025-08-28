import React from 'react'

import './App.css'
import { CartProvider } from './context/CartContext'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import ProductDetails from './pages/ProductDetails'
import AddProduct from './pages/AddProduct'
import EditProduct from './pages/EditProducts'
import Cart from './pages/Cart'
import Products from './pages/Products'
import { BrowserRouter as Router ,Routes,Route } from 'react-router-dom' 

function App() {
  return (
    <>
      {/* router enable client-side routing */}
      <Router>

        {/* provide cart state to the entire tree */}
        <CartProvider>
          <Navbar />
          {/* routes define which page to render for each path */}
          <Routes>
             <Route path="/" element={<Home />}></Route>
             <Route path="/products" element={<Products />}></Route>
             <Route path="/products/:id" element={<ProductDetails />}></Route>
             <Route path="/products/add" element={<AddProduct />}></Route>
             <Route path="/products/edit/:id" element={<EditProduct />}></Route> 
             <Route path="/cart" element={<Cart />}></Route>
          </Routes>
        </CartProvider>
      </Router>
    </>
  )
}

export default App
