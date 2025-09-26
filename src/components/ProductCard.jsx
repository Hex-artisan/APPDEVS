import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({ product, onAdd }) {
  return (
    <div className="product-card">
      <Link to={`/products/${product.id}`}>
        <img src={product.thumbnail || product.images?.[0]} alt={product.title} />
      </Link>
      <div className="info">
        <h3>{product.title}</h3>
        <p className="price">${product.price} <small className="muted">({product.discountPercentage}% off)</small></p>
        <p className="muted">{product.brand} • {product.category}</p>
        <div className="actions">
          <button onClick={() => onAdd(product)}>Add to Cart</button>
          <Link to={`/products/${product.id}`} className="details">Details</Link>
        </div>
      </div>
    </div>
  );
}
