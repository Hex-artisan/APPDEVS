const BASE = 'https://dummyjson.com';

export async function fetchProducts(query = '') {
  const url = query ? `${BASE}/products/search?q=${encodeURIComponent(query)}` : `${BASE}/products`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to fetch products');
  const data = await res.json();
  // the API returns { products, total, skip, limit } for /products
  // and { products, total } for /products/search
  return data.products || [];
}

export async function fetchProductById(id) {
  const res = await fetch(`${BASE}/products/${id}`);
  if (!res.ok) throw new Error('Failed to fetch product');
  return res.json();
}

export async function fetchCategories() {
  const res = await fetch(`${BASE}/products/categories`);
  if (!res.ok) throw new Error('Failed to fetch categories');
  const data = await res.json();
  // API may return array of strings (['smartphones']) or array of objects [{slug,name,url}].
  if (!Array.isArray(data)) return [];
  return data.map(item => {
    if (!item) return { name: '', slug: '' };
    if (typeof item === 'string') return { name: item, slug: item };
    // if object, try common keys
    return { name: item.name || item.title || item.slug || JSON.stringify(item), slug: item.slug || item.name || '' };
  });
}
