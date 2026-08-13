import React, { useState } from 'react';
import { ShoppingBag, Trash2, ArrowRight, Truck, ShieldCheck, ArrowLeft, Tag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ga4 } from '../services/ga4';

export const CartPage: React.FC = () => {
  const {
    cart,
    removeFromCart,
    updateCartQuantity,
    cartTotal,
    freeShippingThreshold,
    navigate,
    showToast,
  } = useStore();

  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);

  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - cartTotal);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.toUpperCase() === 'GEARDROP10') {
      setAppliedDiscount(10);
      showToast('Promo code applied! Saved $10');
    } else {
      showToast('Invalid promo code. Try GEARDROP10', 'info');
    }
  };

  const finalTotal = Math.max(0, cartTotal - appliedDiscount + (remainingForFreeShipping === 0 ? 0 : 5.99));

  const handleCheckout = () => {
    ga4.track('begin_checkout', {
      currency: 'USD',
      value: finalTotal,
      items: cart.map((i) => ({
        item_id: i.product.sku,
        item_name: i.product.name,
        price: i.product.price,
        quantity: i.quantity,
      })),
    });
    navigate('/checkout');
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <ShoppingBag className="w-20 h-20 text-gray-300 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h1>
        <p className="text-sm text-gray-500 mb-8">
          Looks like you haven't added any Google Gear to your cart yet.
        </p>
        <button
          onClick={() => navigate('/shop')}
          className="bg-[#1A73E8] text-white font-bold py-3.5 px-8 rounded-xl hover:bg-[#1557b0] transition-colors"
        >
          EXPLORE GOOGLE GEAR →
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      
      <button
        onClick={() => navigate('/shop')}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-[#1A73E8] mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Continue Shopping</span>
      </button>

      <h1 className="text-3xl font-extrabold text-[#202124] tracking-tight mb-8">
        Shopping Cart ({cart.reduce((a, b) => a + b.quantity, 0)})
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Item List */}
        <div className="lg:col-span-8 bg-white rounded-3xl border border-gray-200 p-6 shadow-xs divide-y divide-gray-100">
          {cart.map((item, idx) => (
            <div key={`${item.product.id}-${idx}`} className="py-6 first:pt-0 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              
              <div className="flex gap-4 items-center">
                <img
                  src={item.product.images[0]}
                  alt={item.product.name}
                  className="w-24 h-24 object-cover rounded-2xl bg-gray-50 border border-gray-200 flex-shrink-0"
                />
                <div>
                  <span className="text-[10px] font-bold text-[#1A73E8] uppercase tracking-wider block">
                    {item.product.categoryLabel}
                  </span>
                  <h3 className="font-bold text-gray-900 text-base leading-snug">
                    {item.product.name}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    {item.selectedColor && `Color: ${item.selectedColor}`}
                    {item.selectedSize && ` | Size: ${item.selectedSize}`}
                  </p>
                  <p className="text-xs font-bold text-gray-900 mt-1">${item.product.price.toFixed(2)} each</p>
                </div>
              </div>

              <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end">
                {/* Qty */}
                <div className="flex items-center border border-gray-200 rounded-xl">
                  <button
                    onClick={() => updateCartQuantity(item.product.id, item.selectedSize, item.selectedColor, item.quantity - 1)}
                    className="px-3 py-1.5 text-gray-600 hover:bg-gray-100 font-bold"
                  >
                    -
                  </button>
                  <span className="px-3 font-bold text-gray-900 text-sm">{item.quantity}</span>
                  <button
                    onClick={() => updateCartQuantity(item.product.id, item.selectedSize, item.selectedColor, item.quantity + 1)}
                    className="px-3 py-1.5 text-gray-600 hover:bg-gray-100 font-bold"
                  >
                    +
                  </button>
                </div>

                <span className="font-bold text-base text-gray-900">
                  ${(item.product.price * item.quantity).toFixed(2)}
                </span>

                <button
                  onClick={() => removeFromCart(item.product.id, item.selectedSize, item.selectedColor)}
                  className="text-gray-400 hover:text-red-500 p-2"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Summary Card */}
        <div className="lg:col-span-4 bg-gray-50 rounded-3xl border border-gray-200 p-6 space-y-6">
          <h2 className="text-lg font-bold text-gray-900 border-b border-gray-200 pb-3">
            Order Summary
          </h2>

          {/* Promo code */}
          <form onSubmit={handleApplyPromo} className="flex gap-2">
            <div className="relative flex-1">
              <Tag className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Promo Code (GEARDROP10)"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-gray-200 rounded-xl uppercase font-mono focus:outline-none focus:ring-2 focus:ring-[#1A73E8]"
              />
            </div>
            <button type="submit" className="bg-[#202124] text-white text-xs font-bold px-4 py-2 rounded-xl hover:bg-[#1A73E8] transition-colors">
              Apply
            </button>
          </form>

          <div className="space-y-2 text-sm text-gray-600">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-bold text-gray-900">${cartTotal.toFixed(2)}</span>
            </div>

            {appliedDiscount > 0 && (
              <div className="flex justify-between text-[#34A853] font-bold">
                <span>Promo Discount</span>
                <span>-${appliedDiscount.toFixed(2)}</span>
              </div>
            )}

            <div className="flex justify-between">
              <span>Estimated Shipping</span>
              <span className="font-bold text-gray-900">
                {remainingForFreeShipping === 0 ? 'FREE' : '$5.99'}
              </span>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-3 flex justify-between text-lg font-black text-gray-900">
            <span>Total</span>
            <span>${finalTotal.toFixed(2)}</span>
          </div>

          <button
            onClick={handleCheckout}
            className="w-full bg-[#1A73E8] hover:bg-[#1557b0] text-white font-bold py-4 px-6 rounded-2xl shadow-md transition-all flex items-center justify-center gap-2 text-sm tracking-wide"
          >
            <span>PROCEED TO CHECKOUT</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <div className="text-[11px] text-gray-400 text-center space-y-1">
            <p className="flex items-center justify-center gap-1 text-gray-600 font-semibold">
              <ShieldCheck className="w-4 h-4 text-[#34A853]" /> 100% Encrypted & Safe Checkout
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};
