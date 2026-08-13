import React, { useState } from 'react';
import { X, Star, ShoppingBag, Heart, Check, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const QuickViewModal: React.FC = () => {
  const { quickViewProduct, setQuickViewProduct, addToCart, wishlist, toggleWishlist, navigate } = useStore();

  if (!quickViewProduct) return null;

  const [selectedColor, setSelectedColor] = useState<string>(
    quickViewProduct.colors?.[0]?.name || ''
  );
  const [selectedSize, setSelectedSize] = useState<string>(
    quickViewProduct.sizes?.[0] || ''
  );
  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const isWishlisted = wishlist.includes(quickViewProduct.id);

  const handleAddToCart = () => {
    addToCart(quickViewProduct, selectedSize, selectedColor, quantity);
    setQuickViewProduct(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div 
        className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative border border-gray-100 flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={() => setQuickViewProduct(null)}
          className="absolute top-4 right-4 z-20 p-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Gallery */}
        <div className="md:w-1/2 p-6 bg-gray-50 flex flex-col justify-between">
          <div className="aspect-square rounded-2xl overflow-hidden bg-white mb-4 border border-gray-100 shadow-xs">
            <img
              src={quickViewProduct.images[activeImageIndex] || quickViewProduct.images[0]}
              alt={quickViewProduct.name}
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Thumbnails */}
          {quickViewProduct.images.length > 1 && (
            <div className="flex gap-2 justify-center">
              {quickViewProduct.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-14 h-14 rounded-lg overflow-hidden border-2 transition-all ${
                    activeImageIndex === idx ? 'border-[#1A73E8]' : 'border-transparent opacity-70'
                  }`}
                >
                  <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Info */}
        <div className="md:w-1/2 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-[#1A73E8] uppercase tracking-wider">
                {quickViewProduct.categoryLabel}
              </span>
              <div className="flex items-center gap-1 text-amber-500">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span className="font-bold text-sm text-gray-800">{quickViewProduct.rating}</span>
                <span className="text-gray-400 text-xs">({quickViewProduct.reviewCount})</span>
              </div>
            </div>

            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2 leading-snug">
              {quickViewProduct.name}
            </h2>

            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-2xl font-extrabold text-gray-900">
                ${quickViewProduct.price.toFixed(2)}
              </span>
              {quickViewProduct.originalPrice && (
                <span className="text-sm text-gray-400 line-through">
                  ${quickViewProduct.originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            <p className="text-sm text-gray-600 mb-6 leading-relaxed">
              {quickViewProduct.description}
            </p>

            {/* Colors */}
            {quickViewProduct.colors && quickViewProduct.colors.length > 0 && (
              <div className="mb-4">
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wide mb-2">
                  Color: <span className="text-gray-900 font-bold">{selectedColor}</span>
                </label>
                <div className="flex gap-2">
                  {quickViewProduct.colors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setSelectedColor(c.name)}
                      className={`w-8 h-8 rounded-full ${c.bgClass} flex items-center justify-center transition-transform ${
                        selectedColor === c.name ? 'ring-2 ring-offset-2 ring-[#1A73E8] scale-110' : 'opacity-80'
                      }`}
                      title={c.name}
                    >
                      {selectedColor === c.name && <Check className="w-4 h-4 text-white drop-shadow-xs" />}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Sizes */}
            {quickViewProduct.sizes && quickViewProduct.sizes.length > 0 && (
              <div className="mb-6">
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wide mb-2">
                  Size: <span className="text-gray-900 font-bold">{selectedSize}</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {quickViewProduct.sizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all ${
                        selectedSize === sz
                          ? 'bg-[#202124] text-white border-black'
                          : 'bg-white text-gray-700 border-gray-200 hover:border-gray-400'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mb-6 flex items-center gap-4">
              <label className="text-xs font-semibold text-gray-700 uppercase tracking-wide">Qty:</label>
              <div className="flex items-center border border-gray-200 rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded-l-lg font-bold"
                >
                  -
                </button>
                <span className="px-4 text-sm font-bold text-gray-900">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded-r-lg font-bold"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3 pt-4 border-t border-gray-100">
            <div className="flex gap-3">
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-[#1A73E8] hover:bg-[#1557b0] text-white font-bold py-3 px-4 rounded-xl shadow-md transition-colors flex items-center justify-center gap-2 text-sm"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Cart</span>
              </button>

              <button
                onClick={() => toggleWishlist(quickViewProduct.id)}
                className={`p-3 rounded-xl border transition-colors ${
                  isWishlisted
                    ? 'border-red-200 bg-red-50 text-[#EA4335]'
                    : 'border-gray-200 hover:bg-gray-50 text-gray-600'
                }`}
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-[#EA4335]' : ''}`} />
              </button>
            </div>

            <button
              onClick={() => {
                const id = quickViewProduct.id;
                setQuickViewProduct(null);
                navigate(`/product/${id}`);
              }}
              className="w-full text-center text-xs text-gray-500 hover:text-[#1A73E8] font-medium py-1 flex items-center justify-center gap-1 group"
            >
              <span>View full product details</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
