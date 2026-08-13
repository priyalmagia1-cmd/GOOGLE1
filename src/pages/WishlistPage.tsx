import React from 'react';
import { Heart, ArrowLeft } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';

export const WishlistPage: React.FC = () => {
  const { wishlist, navigate } = useStore();

  const wishlistedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      
      <button
        onClick={() => navigate('/shop')}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-[#1A73E8] mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Continue Shopping</span>
      </button>

      <div className="flex items-center gap-3 mb-8 border-b border-gray-100 pb-4">
        <Heart className="w-8 h-8 text-[#EA4335] fill-[#EA4335]" />
        <div>
          <h1 className="text-3xl font-extrabold text-[#202124] tracking-tight">
            Saved Gear ({wishlistedProducts.length})
          </h1>
          <p className="text-xs text-gray-500">Your saved items from the Google Gear Drop collection.</p>
        </div>
      </div>

      {wishlistedProducts.length === 0 ? (
        <div className="text-center py-16 bg-gray-50 rounded-3xl border border-gray-200">
          <Heart className="w-16 h-16 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-700 font-bold mb-1">Your wishlist is empty</p>
          <p className="text-xs text-gray-500 mb-6">Click the heart icon on any Google Gear item to save it for later.</p>
          <button
            onClick={() => navigate('/shop')}
            className="bg-[#1A73E8] text-white text-xs font-bold py-3 px-6 rounded-xl hover:bg-[#1557b0] transition-colors"
          >
            EXPLORE GOOGLE GEAR →
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {wishlistedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

    </div>
  );
};
