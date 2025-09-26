import React, { useEffect, useState } from 'react';
import { fetchProducts } from '../api/productsApi';
import ProductCard from './ProductCard';

export default function ProductList({ searchQuery, filters, onAddToCart }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetchProducts(searchQuery).then(list => {
      let out = list;
      if (filters?.category) out = out.filter(p => p.category === filters.category);
      if (filters?.sort) {
        if (filters.sort === 'price-asc') out = out.sort((a,b) => a.price - b.price);
        if (filters.sort === 'price-desc') out = out.sort((a,b) => b.price - a.price);
        if (filters.sort === 'rating-desc') out = out.sort((a,b) => b.rating - a.rating);
      }
      setProducts(out);
    }).catch(err => setError(err.message)).finally(() => setLoading(false));
  }, [searchQuery, filters]);

  if (loading) return <div className="center">Loading products…</div>;
  if (error) return <div className="center error">{error}</div>;

  return (
    <div className="product-list">
      {products.map(p => (
        <ProductCard key={p.id} product={p} onAdd={onAddToCart} />
      ))}
    </div>
  );
}
