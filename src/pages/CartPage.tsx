import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DemoOrder } from '../types';

export const CartPage: React.FC = () => {
  const { cart, orders, updateCartQuantity, removeFromCart, placeDemoOrder } = useApp();
  const [customerName, setCustomerName] = useState('Aarohi Sharma');
  const [city, setCity] = useState('New Delhi');
  const [confirmedOrder, setConfirmedOrder] = useState<DemoOrder | null>(null);

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !city.trim()) return;
    const order = placeDemoOrder(customerName.trim(), city.trim());
    setConfirmedOrder(order);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <div>
        <h1 className="font-serif text-3xl font-bold text-[#24352B]">Shopping Cart & Demo Checkout</h1>
        <p className="text-sm text-[#4E6356] mt-1">
          Orders are simulated and persisted in your browser’s LocalStorage.
        </p>
      </div>

      {confirmedOrder && (
        <div className="rounded-2xl border border-[#285C40]/30 bg-[#DCE8D8]/50 p-6 flex items-start gap-4">
          <CheckCircle2 className="h-7 w-7 text-[#285C40] shrink-0 mt-0.5" />
          <div>
            <h2 className="font-serif text-xl font-bold text-[#24352B]">
              Demo Order Confirmed! ({confirmedOrder.id})
            </h2>
            <p className="text-sm text-[#4E6356] mt-1">
              Thank you, {confirmedOrder.customerName}. Total: ₹{confirmedOrder.total}. Your
              sustainability impact has been updated.
            </p>
          </div>
        </div>
      )}

      {cart.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-[#A8C3A0] bg-white p-12 text-center space-y-4">
          <ShoppingBag className="h-12 w-12 text-[#A8C3A0] mx-auto" />
          <p className="font-serif text-xl text-[#24352B]">Your cart is empty</p>
          <Link
            to="/shop"
            className="inline-block rounded-full bg-[#285C40] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1E4731]"
          >
            Browse Sustainable Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div
                key={item.product.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[#A8C3A0]/40 bg-white p-5"
              >
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#24352B]">
                    {item.product.name}
                  </h3>
                  <p className="text-xs text-[#4E6356]">₹{item.product.price} each (Illustrative)</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="inline-flex items-center rounded-full border border-[#A8C3A0]/60 bg-[#FAF8F2]">
                    <button
                      onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                      aria-label="Decrease quantity"
                      className="p-2"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="px-3 text-sm font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                      aria-label="Increase quantity"
                      className="p-2"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <span className="font-semibold text-[#285C40] w-16 text-right">
                    ₹{item.product.price * item.quantity}
                  </span>
                  <button
                    onClick={() => removeFromCart(item.product.id)}
                    aria-label="Remove item"
                    className="text-rose-600 hover:text-rose-800 p-1"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Checkout Summary */}
          <form
            onSubmit={handleCheckout}
            className="rounded-3xl border border-[#A8C3A0]/40 bg-white p-6 space-y-4 h-fit shadow-sm"
          >
            <h2 className="font-serif text-xl font-bold text-[#24352B]">Order Summary</h2>
            <div className="flex justify-between text-sm text-[#4E6356]">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>
            <div className="flex justify-between text-sm text-[#4E6356]">
              <span>Eco-Packaging</span>
              <span className="text-[#285C40] font-medium">Free</span>
            </div>
            <div className="border-t border-[#A8C3A0]/30 pt-3 flex justify-between font-bold text-[#24352B]">
              <span>Total (Demo)</span>
              <span>₹{subtotal}</span>
            </div>

            <div className="space-y-3 pt-2">
              <div>
                <label className="block text-xs font-medium text-[#4E6356] mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full rounded-xl border border-[#A8C3A0]/60 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#4E6356] mb-1">City</label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full rounded-xl border border-[#A8C3A0]/60 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-[#285C40] py-3 text-sm font-semibold text-white hover:bg-[#1E4731] transition"
            >
              Complete Demo Purchase
            </button>
          </form>
        </div>
      )}

      {/* Demo Order History */}
      {orders.length > 0 && (
        <div className="space-y-4">
          <h2 className="font-serif text-2xl font-bold text-[#24352B]">Demo Order History</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {orders.map((ord) => (
              <div
                key={ord.id}
                className="rounded-2xl border border-[#A8C3A0]/40 bg-white p-5 space-y-2"
              >
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-sm text-[#285C40]">{ord.id}</span>
                  <span className="rounded-full bg-[#DCE8D8] px-2.5 py-0.5 text-[11px] font-semibold text-[#285C40]">
                    {ord.status}
                  </span>
                </div>
                <p className="text-xs text-[#4E6356]">
                  {ord.date} • {ord.customerName} ({ord.city})
                </p>
                <p className="text-sm font-bold text-[#24352B]">Total: ₹{ord.total}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
