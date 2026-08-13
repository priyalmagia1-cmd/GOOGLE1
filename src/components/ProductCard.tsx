import React from 'react';
import { Heart, Eye, ShoppingBag, Star, Sparkles, ArrowLeftRight } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { ga4 } from '../services/ga4';

interface ProductCardProps {
  product: Product;
  badgeOverride?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, badgeOverride }) => {
  const { navigate, addToCart, wishlist, toggleWishlist, setQuickViewProduct, isInCompare, toggleCompare } = useStore();
  const isWishlisted = wishlist.includes(product.id);
  const isComparing = isInCompare(product.id);

  const handleCardClick = () => {
    ga4.track('select_item', {
      item_id: product.sku,
      item_name: product.name,
      item_category: product.category,
      price: product.price,
    });
    navigate(`/product/${product.id}`);
  };

  const badgeText = badgeOverride || 
    (product.isNewDrop ? 'NEW DROP' : product.isLimitedDrop ? 'LIMITED DROP' : product.isBestSeller ? '⭐ BEST SELLER' : product.isTrending ? '🔥 TRENDING' : null);

  return (
    <div className="group relative bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col h-full">
      
      {/* Image Container */}
      <div className="relative aspect-square w-full bg-[#F8F9FA] overflow-hidden cursor-pointer" onClick={handleCardClick}>
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-500 ease-out"
          loading="lazy"
        />

        {/* Secondary image hover effect if available */}
        {product.images[1] && (
          <img
            src={product.images[1]}
            alt={`${product.name} alternate view`}
            className="w-full h-full object-cover object-center absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out"
            loading="lazy"
          />
        )}

        {/* Badge */}
        {badgeText && (
          <div className="absolute top-3 left-3 z-10">
            <span className={`px-2.5 py-1 text-[11px] font-bold rounded-full uppercase tracking-wider flex items-center gap-1 shadow-sm ${
              product.isNewDrop
                ? 'bg-[#1A73E8] text-white'
                : product.isLimitedDrop
                ? 'bg-black text-white border border-gray-700'
                : 'bg-amber-100 text-amber-900'
            }`}>
              {product.isNewDrop && <Sparkles className="w-3 h-3 text-[#FBBC05] fill-[#FBBC05]" />}
              {badgeText}
            </span>
          </div>
        )}

        {/* Top Right Actions: Compare & Wishlist */}
        <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleCompare(product.id);
            }}
            className={`p-2 rounded-full transition-all shadow-md ${
              isComparing
                ? 'bg-[#4285F4] text-white ring-2 ring-blue-300'
                : 'bg-white/90 text-gray-600 hover:text-[#4285F4] hover:bg-white'
            }`}
            aria-label="Compare item"
            title={isComparing ? 'Remove from compare' : 'Compare side-by-side'}
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            className={`p-2 rounded-full transition-all shadow-md ${
              isWishlisted
                ? 'bg-red-50 text-[#EA4335]'
                : 'bg-white/90 text-gray-600 hover:text-[#EA4335] hover:bg-white'
            }`}
            aria-label="Wishlist item"
            title="Add to wishlist"
          >
            <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-[#EA4335]' : ''}`} />
          </button>
        </div>

        {/* Hover Quick Actions Bar */}
        <div className="absolute bottom-3 inset-x-3 z-10 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setQuickViewProduct(product);
              ga4.track('view_item', { trigger: 'quick_view', item_id: product.id });
            }}
            className="flex-1 bg-white/90 backdrop-blur-sm text-gray-800 hover:bg-white hover:text-[#1A73E8] text-xs font-semibold py-2.5 px-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Quick View</span>
          </button>
          
          <button
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product);
            }}
            className="flex-1 bg-[#202124] text-white hover:bg-[#1A73E8] text-xs font-semibold py-2.5 px-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Quick Add</span>
          </button>
        </div>
      </div>

      {/* Card Info */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
            <span className="font-medium tracking-wide uppercase text-[10px] text-gray-400">
              {product.categoryLabel}
            </span>
            <div className="flex items-center gap-1 text-amber-500">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span className="font-bold text-gray-700 text-xs">{product.rating}</span>
              <span className="text-gray-400 text-[10px]">({product.reviewCount})</span>
            </div>
          </div>

          <h3
            onClick={handleCardClick}
            className="font-semibold text-gray-900 text-sm md:text-base leading-snug line-clamp-1 hover:text-[#1A73E8] transition-colors cursor-pointer mb-1"
          >
            {product.name}
          </h3>

          <p className="text-xs text-gray-500 line-clamp-1 mb-2">
            {product.subtitle || product.description}
          </p>
        </div>

        {/* Color Swatches & Price */}
        <div className="pt-2 border-t border-gray-100 flex items-center justify-between mt-2">
          {/* Colors */}
          <div className="flex items-center gap-1">
            {product.colors?.slice(0, 3).map((col) => (
              <span
                key={col.name}
                className={`w-3.5 h-3.5 rounded-full ${col.bgClass} shadow-xs ring-1 ring-gray-200`}
                title={col.name}
              />
            ))}
            {product.colors && product.colors.length > 3 && (
              <span className="text-[10px] text-gray-400 font-medium">+{product.colors.length - 3}</span>
            )}
          </div>

          {/* Price */}
          <div className="text-right">
            {product.originalPrice && (
              <span className="text-xs text-gray-400 line-through mr-1.5 font-normal">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
            <span className="font-bold text-gray-900 text-sm md:text-base">
              ${product.price.toFixed(2)}
            </span>
          </div>
        </div>

      </div>
    </div>
  );
};
