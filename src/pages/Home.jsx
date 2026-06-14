import React from 'react';
import { Link } from 'react-router-dom';
import { cakeProducts } from '../data/mockData';
import bgImage from '../assets/chisteveImage.jpg'

export const Home = () => {
  const featured = cakeProducts.slice(0, 3);
  return (
    <div>
      
      <section
        className="relative bg-cover bg-center py-20 md:py-28 text-white text-center"
     style={{ backgroundImage: `url(${bgImage})` }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 px-4">
          <h1 className="text-4xl md:text-6xl font-bold">Chisteve's Cakes & More</h1>
          <p className="text-base md:text-lg mt-2 max-w-lg mx-auto">
            Freshly baked, beautifully decorated cakes for every celebration in Kontagora.
          </p>
          <Link
            to="/shop"
            className="inline-block mt-6 bg-primary text-white px-6 py-3 rounded-full hover:bg-orange-600 transition"
          >
            Order Now
          </Link>
        </div>
      </section>

      {/* Featured cakes */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">Our Specialties</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map(cake => (
            <div key={cake.id} className="bg-white rounded-xl shadow p-3 hover:shadow-lg transition">
              <img src={cake.image} className="w-full h-48 object-cover rounded" alt={cake.name} />
              <h3 className="font-semibold mt-2">{cake.name}</h3>
              <p className="text-primary font-bold">₦{cake.price.toLocaleString()}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};