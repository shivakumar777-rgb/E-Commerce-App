// React imports
import React from 'react';
// Use cart hook for state and actions
import { useCart } from '../context/CartContext';

const Cart = () => {
  // Pull everything we need from cart context
  const { cart, total, setQty, removeFromCart, clearCart } = useCart();

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Your Cart</h2>

      {/* Empty cart state */}
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div>
          {/* Cart list */}
          {cart.map((item) => (
            <div key={item.id} style={{ display: 'grid', gridTemplateColumns: '80px 1fr auto auto', gap: '1rem', alignItems: 'center', background: '#fff', padding: 12, borderRadius: 8, marginBottom: 10 }}>
              {/* Thumbnail */}
              <img src={item.image} alt={item.title} style={{ width: 70, height: 70, objectFit: 'contain' }} />
              {/* Title */}
              <div>
                <div style={{ fontWeight: 'bold' }}>{item.title}</div>
                <div style={{ color: '#555' }}>${item.price} each</div>
              </div>
              {/* Quantity input */}
              <input
                type="number"
                min="1"
                value={item.qty}
                onChange={(e) => setQty(item.id, Number(e.target.value))}
                style={{ width: 70, padding: 6 }}
              />
              {/* Remove */}
              <button onClick={() => removeFromCart(item.id)} className="btn delete">Remove</button>
            </div>
          ))}

          {/* Summary */}
          <div style={{ textAlign: 'right', marginTop: 20 }}>
            <h3>Total: ${total.toFixed(2)}</h3>
            <button onClick={clearCart} className="btn" style={{ background: '#333', color: '#fff' }}>Clear Cart</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
