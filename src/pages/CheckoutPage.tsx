import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, CreditCard, Lock, ShieldCheck, Sparkles, Building, User } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ga4 } from '../services/ga4';

export const CheckoutPage: React.FC = () => {
  const { cart, cartTotal, clearCart, navigate } = useStore();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');

  const [formData, setFormData] = useState({
    firstName: 'Alex',
    lastName: 'Developer',
    email: 'alex.developer@google.com',
    address: '1600 Amphitheatre Parkway',
    city: 'Mountain View',
    state: 'CA',
    zip: '94043',
    cardName: 'Alex Developer',
    cardNumber: '•••• •••• •••• 4242',
    expDate: '12/28',
    cvv: '888',
  });

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const newOrderId = `GGD-2026-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(newOrderId);

    // Track purchase event in GA4
    ga4.track('purchase', {
      transaction_id: newOrderId,
      value: cartTotal,
      currency: 'USD',
      shipping: 0,
      items: cart.map((i) => ({
        item_id: i.product.sku,
        item_name: i.product.name,
        price: i.product.price,
        quantity: i.quantity,
      })),
      utm_campaign: 'google_gear_drop',
    });

    setOrderPlaced(true);
    clearCart();
  };

  if (orderPlaced) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center animate-fadeIn">
        <div className="w-20 h-20 bg-green-50 text-[#34A853] rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
          <CheckCircle2 className="w-12 h-12" />
        </div>

        <span className="text-xs font-bold text-[#1A73E8] uppercase tracking-widest block mb-1">
          ORDER CONFIRMED
        </span>

        <h1 className="text-3xl font-black text-gray-900 mb-2">
          Thank you for your order!
        </h1>

        <p className="text-sm text-gray-600 mb-6">
          Order ID: <strong className="font-mono text-gray-900">{orderId}</strong>
        </p>

        <div className="bg-gray-50 rounded-3xl p-6 border border-gray-200 text-left text-xs space-y-3 mb-8">
          <div className="flex justify-between border-b border-gray-200 pb-2">
            <span className="text-gray-500">Deliver to:</span>
            <span className="font-semibold text-gray-900">{formData.firstName} {formData.lastName} ({formData.address})</span>
          </div>
          <div className="flex justify-between border-b border-gray-200 pb-2">
            <span className="text-gray-500">Confirmation email sent to:</span>
            <span className="font-semibold text-gray-900">{formData.email}</span>
          </div>
          <div className="flex justify-between font-bold text-sm text-gray-900 pt-1">
            <span>Total Paid:</span>
            <span className="text-[#1A73E8]">${cartTotal.toFixed(2)}</span>
          </div>
        </div>

        <button
          onClick={() => navigate('/')}
          className="bg-[#202124] text-white font-bold py-3.5 px-8 rounded-xl hover:bg-[#1A73E8] transition-colors"
        >
          BACK TO GOOGLE GEAR DROP HOME →
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      
      <button
        onClick={() => navigate('/cart')}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-[#1A73E8] mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Cart</span>
      </button>

      <div className="mb-8 border-b border-gray-100 pb-4">
        <span className="text-xs font-bold text-[#1A73E8] uppercase tracking-widest block mb-1">
          SECURE CHECKOUT
        </span>
        <h1 className="text-3xl font-extrabold text-[#202124] tracking-tight">
          Checkout
        </h1>
      </div>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Shipping & Payment Form */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Shipping Address */}
          <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-xs space-y-4">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2">
              <User className="w-4 h-4 text-[#1A73E8]" />
              Shipping Information
            </h2>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">First Name</label>
                <input
                  type="text"
                  required
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#1A73E8]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Last Name</label>
                <input
                  type="text"
                  required
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#1A73E8]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Email Address</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-3.5 py-2 text-xs border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#1A73E8]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Street Address</label>
              <input
                type="text"
                required
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full px-3.5 py-2 text-xs border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#1A73E8]"
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">City</label>
                <input
                  type="text"
                  required
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#1A73E8]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">State</label>
                <input
                  type="text"
                  required
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#1A73E8]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Zip Code</label>
                <input
                  type="text"
                  required
                  value={formData.zip}
                  onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#1A73E8]"
                />
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-xs space-y-4">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-[#1A73E8]" />
              Payment Method
            </h2>

            <div className="p-3 bg-blue-50/60 rounded-2xl border border-blue-100 flex items-center gap-3 text-xs text-blue-900">
              <Lock className="w-4 h-4 text-[#1A73E8]" />
              <span>Simulated Google Pay / Credit Card Demo. No real charge occurs.</span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Name on Card</label>
              <input
                type="text"
                required
                value={formData.cardName}
                onChange={(e) => setFormData({ ...formData, cardName: e.target.value })}
                className="w-full px-3.5 py-2 text-xs border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#1A73E8]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Card Number</label>
              <input
                type="text"
                required
                value={formData.cardNumber}
                onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                className="w-full px-3.5 py-2 text-xs border border-gray-200 rounded-xl font-mono focus:ring-2 focus:ring-[#1A73E8]"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Expiration Date</label>
                <input
                  type="text"
                  required
                  value={formData.expDate}
                  onChange={(e) => setFormData({ ...formData, expDate: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs border border-gray-200 rounded-xl font-mono focus:ring-2 focus:ring-[#1A73E8]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">CVV</label>
                <input
                  type="text"
                  required
                  value={formData.cvv}
                  onChange={(e) => setFormData({ ...formData, cvv: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs border border-gray-200 rounded-xl font-mono focus:ring-2 focus:ring-[#1A73E8]"
                />
              </div>
            </div>
          </div>

        </div>

        {/* Order Review Side */}
        <div className="lg:col-span-4 bg-gray-50 rounded-3xl border border-gray-200 p-6 space-y-6">
          <h2 className="text-[#202124] font-bold text-base border-b border-gray-200 pb-3">
            Your Order Items ({cart.length})
          </h2>

          <div className="space-y-3 max-h-60 overflow-y-auto pr-1 text-xs">
            {cart.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center bg-white p-2.5 rounded-xl border border-gray-200">
                <div className="flex items-center gap-2.5">
                  <img src={item.product.images[0]} alt={item.product.name} className="w-10 h-10 object-cover rounded-lg bg-gray-50" />
                  <div>
                    <p className="font-bold text-gray-900 line-clamp-1">{item.product.name}</p>
                    <p className="text-[10px] text-gray-500">Qty: {item.quantity}</p>
                  </div>
                </div>
                <span className="font-bold text-gray-900">${(item.product.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="space-y-1.5 text-xs text-gray-600 border-t border-gray-200 pt-3">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-bold text-gray-900">${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Express Shipping</span>
              <span className="font-bold text-gray-900">FREE</span>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-3 flex justify-between text-base font-black text-gray-900">
            <span>Total</span>
            <span className="text-[#1A73E8]">${cartTotal.toFixed(2)}</span>
          </div>

          <button
            type="submit"
            className="w-full bg-[#1A73E8] hover:bg-[#1557b0] text-white font-bold py-4 px-6 rounded-2xl shadow-lg transition-all text-sm tracking-wide"
          >
            PLACE ORDER (${cartTotal.toFixed(2)})
          </button>

          <p className="text-[10px] text-gray-400 text-center">
            Triggers GA4 <code className="font-mono text-gray-600">purchase</code> event.
          </p>
        </div>

      </form>
    </div>
  );
};
