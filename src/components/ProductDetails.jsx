import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchProductById } from '../api/productsApi';

export default function ProductDetails({ onAdd }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetchProductById(id).then(p => setProduct(p)).catch(e => setError(e.message)).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="center">Loading…</div>;
  if (error) return <div className="center error">{error}</div>;
  if (!product) return <div className="center">No product found</div>;

  return (
    <div className="product-details container">
      <button onClick={() => navigate(-1)} className="back">← Back</button>
      <div className="details-grid">
        <div className="gallery">
          <img src={product.thumbnail || product.images?.[0]} alt={product.title} />
        </div>
        <div className="meta">
          <h2>{product.title}</h2>
          <p className="muted">{product.brand} • {product.category}</p>
          <p className="price">${product.price} <small className="muted">({product.discountPercentage}% off)</small></p>
          <p>Rating: {product.rating} • Stock: {product.stock}</p>
          <p className="description">{product.description}</p>
          <div className="actions">
            <button onClick={() => onAdd(product)}>Add to cart</button>
            <button onClick={() => navigate('/cart')}>Go to cart</button>
          </div>
        </div>
      </div>
    </div>
  );
}
