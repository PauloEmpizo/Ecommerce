import React from 'react';
import ProductCard from '../components/ProductCard';

const sampleProducts = [
  { id: 1, name: 'Smartphone', price: 599, image: 'https://via.placeholder.com/300x200' },
  { id: 2, name: 'Wireless Headphones', price: 199, image: 'https://via.placeholder.com/300x200' },
  { id: 3, name: 'Laptop', price: 899, image: 'https://via.placeholder.com/300x200' },
  { id: 4, name: 'Smart Watch', price: 149, image: 'https://via.placeholder.com/300x200' }
];

export default function ProductList() {
  return (
    <div className="container">
      <h2>Products</h2>
      <div className="product-grid">
        {sampleProducts.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}