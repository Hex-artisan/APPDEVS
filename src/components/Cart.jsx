import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Cart({ items, onRemove, onUpdateQty }) {
  const navigate = useNavigate();
  const total = items.reduce((s,i) => s + i.price * i.qty, 0);

  return (
    <div className="container cart-page">
      <h2>Your Cart</h2>
      {items.length === 0 ? (
        <div className="center">Your cart is empty. <Link to="/">Browse products</Link></div>
      ) : (
        <>
          <ul className="cart-list">
            {items.map(it => (
              <li key={it.id} className="cart-item">
                <img src={it.thumbnail || it.images?.[0]} alt={it.title} />
                <div className="meta">
                  <h4>{it.title}</h4>
                  <p>${it.price} • Qty: <input type="number" min="1" value={it.qty} onChange={e => onUpdateQty(it.id, Number(e.target.value))} /></p>
                </div>
                <div className="actions">
                  <button onClick={() => onRemove(it.id)}>Remove</button>
                </div>
              </li>
            ))}
          </ul>
          <div className="cart-summary">
            <p>Total: <strong>${total.toFixed(2)}</strong></p>
            <button onClick={() => navigate('/checkout')}>Proceed to Checkout</button>
          </div>
        </>
      )}
    </div>
  );
}
