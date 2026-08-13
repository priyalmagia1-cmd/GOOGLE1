import React, { useState } from 'react';
import { Search, X, ArrowRight, TrendingUp } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { ga4 } from '../services/ga4';

export const SearchOverlay: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen, searchQuery, setSearchQuery, navigate } = useStore();
  const [activeTab, setActiveTab] = useState<'all' | 'apparel' | 'accessories' | 'bags' | 'drinkware'>('all');

  if (!isSearchOpen) return null;

  const popularSearches = [
    'Google T-shirt',
    'Google hoodie',
    'Google mug',
    'Google cap',
    'Tech backpack',
    'Tumbler',
    'Enamel pins',
    'Desk mat'
  ];

  const filteredProducts = PRODUCTS.filter((p) => {
    const matchesQuery =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesTab = activeTab === 'all' || p.category === activeTab;

    return matchesQuery && matchesTab;
  });

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      ga4.track('search', { search_term: searchQuery });
      setIsSearchOpen(false);
      navigate('/shop');
    }
  };

  const handleTagClick = (tag: string) => {
    setSearchQuery(tag);
    ga4.track('search', { search_term: tag, trigger: 'popular_tag' });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md p-4 md:p-10 flex flex-col items-center animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-3xl w-full p-6 shadow-2xl relative border border-gray-100 flex flex-col max-h-[85vh]">
        
        {/* Header & Input */}
        <div className="flex items-center justify-between pb-4 border-b border-gray-100">
          <form onSubmit={handleSearchSubmit} className="flex-1 flex items-center gap-3 bg-gray-100 px-4 py-3 rounded-2xl">
            <Search className="w-5 h-5 text-gray-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Google gear..."
              className="w-full bg-transparent border-none text-base font-medium text-gray-900 focus:outline-none placeholder-gray-400"
              autoFocus
            />
            {searchQuery && (
              <button type="button" onClick={() => setSearchQuery('')} className="text-xs text-gray-400 hover:text-gray-600">
                Clear
              </button>
            )}
          </form>

          <button
            onClick={() => setIsSearchOpen(false)}
            className="p-2.5 ml-3 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Popular Tags */}
        <div className="py-4 border-b border-gray-100">
          <div className="flex items-center gap-2 text-xs font-bold text-gray-500 uppercase tracking-wider mb-2.5">
            <TrendingUp className="w-3.5 h-3.5 text-[#1A73E8]" />
            <span>Popular Searches</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {popularSearches.map((tag) => (
              <button
                key={tag}
                onClick={() => handleTagClick(tag)}
                className="px-3 py-1.5 bg-gray-50 hover:bg-blue-50 text-gray-700 hover:text-[#1A73E8] rounded-full text-xs font-semibold transition-colors border border-gray-200 hover:border-blue-200"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex gap-2 py-3 border-b border-gray-100 overflow-x-auto text-xs font-semibold">
          {(['all', 'apparel', 'accessories', 'bags', 'drinkware'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 rounded-lg capitalize whitespace-nowrap transition-colors ${
                activeTab === tab
                  ? 'bg-[#1A73E8] text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Results List */}
        <div className="flex-1 overflow-y-auto py-4 space-y-3">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-10 text-gray-500">
              <p className="font-semibold mb-1">No gear found matching "{searchQuery}"</p>
              <p className="text-xs text-gray-400">Try searching for hoodie, cap, backpack, mug or water bottle.</p>
            </div>
          ) : (
            filteredProducts.map((product) => (
              <div
                key={product.id}
                onClick={() => {
                  setIsSearchOpen(false);
                  navigate(`/product/${product.id}`);
                }}
                className="flex items-center justify-between p-3 hover:bg-blue-50/60 rounded-2xl cursor-pointer transition-colors border border-transparent hover:border-blue-100 group"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-14 h-14 object-cover rounded-xl bg-gray-100 border border-gray-200"
                  />
                  <div>
                    <span className="text-[10px] font-bold text-[#1A73E8] uppercase tracking-wider block">
                      {product.categoryLabel}
                    </span>
                    <h4 className="text-sm font-semibold text-gray-900 group-hover:text-[#1A73E8] transition-colors">
                      {product.name}
                    </h4>
                    <p className="text-xs text-gray-500 line-clamp-1">{product.subtitle}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-bold text-sm text-gray-900">${product.price.toFixed(2)}</span>
                  <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#1A73E8] group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
};
