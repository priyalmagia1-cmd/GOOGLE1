import React from 'react';
import { X, Trash2, ShoppingBag, ArrowRight, Truck, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { ga4 } from '../services/ga4';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateCartQuantity,
    cartTotal,
    freeShippingThreshold,
    navigate,
    addToCart,
  } = useStore();

  if (!isCartOpen) return null;

  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - cartTotal);
  const progressPercent = Math.min(100, (cartTotal / freeShippingThreshold) * 100);

  // Recommendations
  const cartProductIds = cart.map((i) => i.product.id);
  const recommendations = PRODUCTS.filter((p) => !cartProductIds.includes(p.id)).slice(0, 3);

  const handleCheckoutClick = () => {
    ga4.track('begin_checkout', {
      currency: 'USD',
      value: cartTotal,
      items: cart.map((item) => ({
        item_id: item.product.sku,
        item_name: item.product.name,
        price: item.product.price,
        quantity: item.quantity,
      })),
    });
    setIsCartOpen(false);
    navigate('/checkout');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between border-l border-gray-100">
          
          {/* Top Header */}
          <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-gray-50">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#1A73E8]" />
              <h2 className="text-lg font-bold text-gray-900">Your Cart</h2>
              <span className="text-xs bg-blue-100 text-[#1A73E8] px-2 py-0.5 rounded-full font-bold">
                {cart.reduce((a, b) => a + b.quantity, 0)} items
              </span>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-200 rounded-full transition-colors"
              aria-label="Close cart drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Meter */}
          <div className="bg-blue-50/80 px-5 py-3 border-b border-blue-100">
            <div className="flex items-center gap-2 text-xs font-semibold text-gray-800 mb-1.5">
              <Truck className="w-4 h-4 text-[#1A73E8]" />
              {remainingForFreeShipping > 0 ? (
                <span>
                  Add <strong className="text-[#1A73E8]">${remainingForFreeShipping.toFixed(2)}</strong> more for <strong>Free Express Shipping</strong>!
                </span>
              ) : (
                <span className="text-[#34A853] font-bold flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  Congrats! You unlocked Free Shipping!
                </span>
              )}
            </div>
            <div className="w-full bg-blue-200/60 h-2 rounded-full overflow-hidden">
              <div
                className="bg-[#1A73E8] h-full transition-all duration-500 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4 divide-y divide-gray-100">
            {cart.length === 0 ? (
              <div className="text-center py-12">
                <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-600 font-semibold mb-2">Your cart is empty</p>
                <p className="text-xs text-gray-400 mb-6">Explore the Google Gear Drop and grab your favorites.</p>
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    navigate('/new-drops');
                  }}
                  className="bg-[#202124] text-white text-xs font-bold py-3 px-6 rounded-xl hover:bg-[#1A73E8] transition-colors"
                >
                  EXPLORE NEW DROPS →
                </button>
              </div>
            ) : (
              cart.map((item, index) => (
                <div key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}-${index}`} className="pt-4 first:pt-0 flex gap-4">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-20 h-20 object-cover rounded-xl border border-gray-100 bg-gray-50 flex-shrink-0"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h4 className="font-semibold text-sm text-gray-900 line-clamp-1">
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.product.id, item.selectedSize, item.selectedColor)}
                          className="text-gray-400 hover:text-red-500 p-1"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="text-xs text-gray-500 mt-0.5 space-x-2">
                        {item.selectedColor && <span>Color: {item.selectedColor}</span>}
                        {item.selectedSize && <span>Size: {item.selectedSize}</span>}
                      </div>
                    </div>

                    <div className="flex justify-between items-center mt-2">
                      <div className="flex items-center border border-gray-200 rounded-lg text-xs">
                        <button
                          onClick={() =>
                            updateCartQuantity(item.product.id, item.selectedSize, item.selectedColor, item.quantity - 1)
                          }
                          className="px-2.5 py-1 text-gray-600 hover:bg-gray-100 font-bold"
                        >
                          -
                        </button>
                        <span className="px-2.5 font-bold text-gray-900">{item.quantity}</span>
                        <button
                          onClick={() =>
                            updateCartQuantity(item.product.id, item.selectedSize, item.selectedColor, item.quantity + 1)
                          }
                          className="px-2.5 py-1 text-gray-600 hover:bg-gray-100 font-bold"
                        >
                          +
                        </button>
                      </div>

                      <span className="font-bold text-sm text-gray-900">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}

            {/* Recommendations: "You might also like" */}
            {cart.length > 0 && recommendations.length > 0 && (
              <div className="pt-6 border-t border-gray-100">
                <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-3">
                  You might also like
                </h3>
                <div className="space-y-3">
                  {recommendations.map((rec) => (
                    <div key={rec.id} className="flex items-center justify-between bg-gray-50 p-2.5 rounded-xl border border-gray-100">
                      <div className="flex items-center gap-2.5">
                        <img src={rec.images[0]} alt={rec.name} className="w-12 h-12 object-cover rounded-lg bg-white" />
                        <div>
                          <p className="text-xs font-semibold text-gray-900 line-clamp-1">{rec.name}</p>
                          <p className="text-xs text-gray-500 font-bold">${rec.price.toFixed(2)}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => addToCart(rec)}
                        className="text-xs bg-white text-[#1A73E8] border border-blue-200 hover:bg-blue-50 font-bold py-1.5 px-3 rounded-lg transition-colors"
                      >
                        + Add
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Bottom Footer & CTA */}
          {cart.length > 0 && (
            <div className="p-5 border-t border-gray-100 bg-gray-50 space-y-3">
              <div className="space-y-1.5 text-xs text-gray-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-bold text-gray-900 text-sm">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Shipping</span>
                  <span className="font-medium text-gray-900">
                    {remainingForFreeShipping === 0 ? 'FREE' : '$5.99'}
                  </span>
                </div>
              </div>

              <div className="pt-2 border-t border-gray-200 flex justify-between text-base font-extrabold text-gray-900">
                <span>Total</span>
                <span>${(cartTotal + (remainingForFreeShipping === 0 ? 0 : 5.99)).toFixed(2)}</span>
              </div>

              <button
                onClick={handleCheckoutClick}
                className="w-full bg-[#1A73E8] hover:bg-[#1557b0] text-white font-bold py-3.5 px-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 text-sm tracking-wide"
              >
                <span>CHECKOUT</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setIsCartOpen(false)}
                className="w-full text-center text-xs text-gray-500 hover:text-gray-900 font-semibold py-1"
              >
                CONTINUE SHOPPING
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
