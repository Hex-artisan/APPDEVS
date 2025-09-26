import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './styles.css';
import Header from './components/Header';
import SearchFilterBar from './components/SearchFilterBar';
import ProductList from './components/ProductList';
import ProductDetails from './components/ProductDetails';
import Cart from './components/Cart';
import Checkout from './components/Checkout';

function App() {
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({});
  const [cart, setCart] = useState([]);

  function addToCart(product) {
    setCart(prev => {
      const exists = prev.find(p => p.id === product.id);
      if (exists) return prev.map(p => p.id === product.id ? { ...p, qty: p.qty + 1 } : p);
      return [...prev, { ...product, qty: 1 }];
    });
  }

  function removeFromCart(id) {
    setCart(prev => prev.filter(p => p.id !== id));
  }

  function updateQty(id, qty) {
    setCart(prev => prev.map(p => p.id === id ? { ...p, qty: qty > 0 ? qty : 1 } : p));
  }

  function clearCart() { setCart([]); }

  return (
    <BrowserRouter>
      <Header cartCount={cart.reduce((s, i) => s + i.qty, 0)} />
      <SearchFilterBar onSearch={setSearch} onFilter={(f) => setFilters(f)} />
      <Routes>
        <Route path="/" element={<ProductList searchQuery={search} filters={filters} onAddToCart={addToCart} />} />
        <Route path="/products/:id" element={<ProductDetails onAdd={addToCart} />} />
        <Route path="/cart" element={<Cart items={cart} onRemove={removeFromCart} onUpdateQty={updateQty} />} />
        <Route path="/checkout" element={<Checkout items={cart} onClear={clearCart} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
