import React from 'react';
import { Link } from 'react-router-dom';

export default function Header({ cartCount }) {
  return (
    <header className="site-header">
      <div className="container">
        <Link to="/" className="logo">E-Shop</Link>
        <nav>
          <Link to="/">Products</Link>
          <Link to="/cart">Cart ({cartCount})</Link>
        </nav>
      </div>
    </header>
  );
}
