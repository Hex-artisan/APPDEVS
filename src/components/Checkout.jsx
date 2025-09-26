import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Checkout({ items, onClear }) {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const navigate = useNavigate();

  const total = items.reduce((s,i) => s + i.price * i.qty, 0);

  function submit(e) {
    e.preventDefault();
    // In a real app we'd call a backend. For this midterm simple confirmation is fine.
    alert(`Thank you ${name}! Your order of $${total.toFixed(2)} has been placed.`);
    onClear();
    navigate('/');
  }

  return (
    <div className="container checkout-page">
      <h2>Checkout</h2>
      {items.length === 0 ? (
        <div className="center">No items to checkout.</div>
      ) : (
        <form onSubmit={submit} className="checkout-form">
          <label>
            Full name
            <input value={name} onChange={e => setName(e.target.value)} required />
          </label>
          <label>
            Address
            <textarea value={address} onChange={e => setAddress(e.target.value)} required />
          </label>
          <p>Total: <strong>${total.toFixed(2)}</strong></p>
          <button type="submit">Place Order</button>
        </form>
      )}
    </div>
  );
}
