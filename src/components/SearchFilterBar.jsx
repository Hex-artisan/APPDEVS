import React, { useEffect, useRef, useState } from 'react';
import { fetchCategories, fetchProducts } from '../api/productsApi';

export default function SearchFilterBar({ onSearch, onFilter }) {
  const [q, setQ] = useState('');
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const activeIndex = useRef(-1);

  // debounce timer
  const debounceRef = useRef(null);

  useEffect(() => {
    fetchCategories().then(setCategories).catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    if (!q) {
      setSuggestions([]);
      return;
    }
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      // use the products search endpoint to get matching titles for suggestions
      fetchProducts(q).then(list => {
        setSuggestions(list.slice(0, 6).map(p => ({ id: p.id, title: p.title })));
        setShowSuggestions(true);
      }).catch(() => setSuggestions([]));
    }, 300);
  }, [q]);

  function submit(e) {
    e.preventDefault();
    onSearch(q);
    onFilter({ category, sort });
    setShowSuggestions(false);
  }

  function pickSuggestion(s) {
    setQ(s.title);
    onSearch(s.title);
    setShowSuggestions(false);
  }

  function onKeyDown(e) {
    if (!showSuggestions) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      activeIndex.current = Math.min(activeIndex.current + 1, suggestions.length - 1);
      setQ(suggestions[activeIndex.current]?.title || q);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      activeIndex.current = Math.max(activeIndex.current - 1, 0);
      setQ(suggestions[activeIndex.current]?.title || q);
    } else if (e.key === 'Enter') {
      if (activeIndex.current >= 0 && suggestions[activeIndex.current]) {
        e.preventDefault();
        pickSuggestion(suggestions[activeIndex.current]);
      }
    } else if (e.key === 'Escape') {
      setShowSuggestions(false);
    }
  }

  return (
    <form className="search-bar" onSubmit={submit} autoComplete="off">
      <div className="typeahead">
        <input value={q} onChange={e => { setQ(e.target.value); activeIndex.current = -1; }} onKeyDown={onKeyDown} placeholder="Search products..." onFocus={() => q && setShowSuggestions(true)} />
        {showSuggestions && suggestions.length > 0 && (
          <ul className="suggestions">
            {suggestions.map((s, idx) => (
              <li key={s.id} className={idx === activeIndex.current ? 'active' : ''} onMouseDown={() => pickSuggestion(s)}>{s.title}</li>
            ))}
          </ul>
        )}
      </div>
  <select value={category} onChange={e => setCategory(e.target.value)}>
        <option value="">All Categories</option>
        {categories.map((c) => {
          // c may be {name,slug} or a string
          const name = typeof c === 'string' ? c : (c.name || c.slug || JSON.stringify(c));
          const value = typeof c === 'string' ? c : (c.slug || c.name || name);
          return <option key={value} value={value}>{name}</option>;
        })}
      </select>
      <select value={sort} onChange={e => setSort(e.target.value)}>
        <option value="">Sort</option>
        <option value="price-asc">Price: Low &uarr;</option>
        <option value="price-desc">Price: High &darr;</option>
        <option value="rating-desc">Top Rated</option>
      </select>
      <button type="submit">Apply</button>
    </form>
  );
}
