import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { cakeProducts } from '../data/mockData';
import { ShoppingCart, Heart } from 'lucide-react';

export const Shop = ({ addToCart }) => {
  const [filter, setFilter] = useState('all');
  const categories = ['all', ...new Set(cakeProducts.map(p => p.category))];
  const filtered = filter === 'all' ? cakeProducts : cakeProducts.filter(p => p.category === filter);

  const handleAddToCart = (cake) => {
    addToCart(cake);
    toast.success(`${cake.name} added to cart!`);
  };

  return (
    <div className="p-4 md:p-6">
      <h1 className="text-2xl md:text-3xl font-bold mb-4">Our Cakes</h1>
      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-1 rounded-full text-sm capitalize ${
              filter === cat ? 'bg-primary text-white' : 'bg-gray-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(cake => (
          <div key={cake.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
            <img src={cake.image} alt={cake.name} className="w-full h-56 object-cover" />
            <div className="p-4">
              <h3 className="text-lg font-semibold">{cake.name}</h3>
              <p className="text-primary font-bold mt-1">₦{cake.price.toLocaleString()}</p>
              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => handleAddToCart(cake)}
                  className="flex-1 bg-primary text-white py-2 rounded-lg flex items-center justify-center gap-1"
                >
                  <ShoppingCart className="w-4 h-4" /> Add to Cart
                </button>
                <button className="p-2 border rounded-lg">
                  <Heart className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};