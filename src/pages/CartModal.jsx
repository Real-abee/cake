import React from 'react';
import { X, Minus, Plus, Trash2 } from 'lucide-react';

export const CartModal = ({ cart, updateQuantity, removeItem, onClose, isOpen }) => {
  if (!isOpen) return null;
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-end">
      <div className="bg-white w-full max-w-md h-full overflow-y-auto p-6">
        <div className="flex justify-between items-center mb-4"><h2 className="text-xl font-bold">Your Cart</h2><button onClick={onClose}><X /></button></div>
        {cart.length === 0 ? <p>Cart is empty</p> : (
          <>
            {cart.map(item => (
              <div key={item.id} className="flex gap-3 border-b py-3">
                <img src={item.image} className="w-16 h-16 object-cover rounded" />
                <div className="flex-1"><h4>{item.name}</h4><p className="text-primary">₦{item.price.toLocaleString()}</p><div className="flex items-center gap-2 mt-1"><button onClick={() => updateQuantity(item.id, item.quantity - 1)}><Minus className="w-3 h-3" /></button><span>{item.quantity}</span><button onClick={() => updateQuantity(item.id, item.quantity + 1)}><Plus className="w-3 h-3" /></button><button onClick={() => removeItem(item.id)}><Trash2 className="w-4 h-4 text-red-500" /></button></div></div>
                <div className="font-bold">₦{(item.price * item.quantity).toLocaleString()}</div>
              </div>
            ))}
            <div className="mt-4 pt-3 border-t"><div className="flex justify-between font-bold text-lg"><span>Total</span><span>₦{total.toLocaleString()}</span></div><button className="w-full bg-primary text-white py-2 rounded-lg mt-4">Proceed to Checkout</button></div>
          </>
        )}
      </div>
    </div>
  );
};