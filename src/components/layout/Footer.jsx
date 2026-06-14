import React from 'react';
import { FaFacebook, FaInstagram, FaTwitter, FaEnvelope } from 'react-icons/fa';
import { Phone, Mail, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-bold mb-3">Chisteve's Cakes & More</h3>
          <p>Delicious homemade cakes for every occasion in Kontagora and beyond.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Contact</h4>
          <p className="flex items-center gap-2"><Phone className="w-4 h-4" /> 08166722655</p>
          <p className="flex items-center gap-2 mt-2"><Mail className="w-4 h-4" /> chisteve88@gmail.com</p>
          <p className="flex items-center gap-2 mt-2"><MapPin className="w-4 h-4" /> Kontagora, Nigeria</p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Follow Us</h4>
          <div className="flex gap-4">
            <FaFacebook className="w-5 h-5 cursor-pointer hover:text-primary" />
            <FaInstagram className="w-5 h-5 cursor-pointer hover:text-primary" />
            <FaTwitter className="w-5 h-5 cursor-pointer hover:text-primary" />
            <FaEnvelope className="w-5 h-5 cursor-pointer hover:text-primary" />
          </div>
        </div>
      </div>
      <div className="text-center py-4 border-t border-gray-800 text-sm">© 2025 Chisteve's Cakes. All rights reserved.</div>
    </footer>
  );
};