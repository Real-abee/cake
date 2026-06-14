import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Menu, X, Cake } from 'lucide-react';

export const Navbar = ({ cartCount, onCartClick }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-primary">
          <Cake className="w-6 h-6" /> Chisteve's Cakes
        </Link>
        <div className="hidden md:flex gap-6 items-center">
          <Link to="/" className="hover:text-primary">Home</Link>
         <Link to="/shop" className="hover:text-primary">Shop</Link>
         <Link to="/dashboard" className="hover:text-primary">Dashboard</Link>
          <button onClick={onCartClick} className="relative">
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
        <button classNa me="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>
      {isOpen && (
        <div className="md:hidden bg-white border-t p-4 flex flex-col gap-3">
          <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/shop" onClick={() => setIsOpen(false)}>Shop</Link>
          <Link to="/dashboard" className="hover:text-primary">Dashboard</Link>
          <button onClick={() => { onCartClick(); setIsOpen(false); }} className="flex items-center gap-2">
            Cart {cartCount > 0 && `(${cartCount})`}
          </button>
        </div>
      )}
    </nav>
  );
};