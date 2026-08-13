import React, { useState } from 'react';
import { SlidersHorizontal, Grid, List, Search, ArrowLeftRight } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { ProductCategory } from '../types';
import { useStore } from '../context/StoreContext';

export const ShopPage: React.FC = () => {
  const { compareList, setIsCompareModalOpen } = useStore();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating'>('featured');
  const [priceMax, setPriceMax] = useState<number>(200);
  const [filterQuery, setFilterQuery] = useState('');

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesPrice = product.price <= priceMax;
    const matchesQuery =
      product.name.toLowerCase().includes(filterQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(filterQuery.toLowerCase());

    return matchesCategory && matchesPrice && matchesQuery;
  }).sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0; // featured default order
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      
      {/* Header */}
      <div className="mb-8 border-b border-gray-100 pb-6">
        <span className="text-xs font-bold text-[#1A73E8] uppercase tracking-widest block mb-1">
          GOOGLE GEAR STORE
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-[#202124] tracking-tight">
          All Products
        </h1>
        <p className="text-sm text-gray-600 mt-1">
          Explore the full catalog of official Google merchandise, apparel, bags, accessories, and gifts.
        </p>
      </div>

      {/* Filter & Controls Bar */}
      <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        {/* Category Pills */}
        <div className="flex gap-2 overflow-x-auto pb-1 md:pb-0 text-xs font-semibold">
          {[
            { id: 'all', label: 'All Gear' },
            { id: 'apparel', label: 'Apparel' },
            { id: 'accessories', label: 'Accessories' },
            { id: 'bags', label: 'Bags' },
            { id: 'drinkware', label: 'Drinkware' },
            { id: 'gifts', label: 'Gifts' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-2 rounded-xl whitespace-nowrap transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-[#1A73E8] text-white font-bold'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search & Sort */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1 md:w-48">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Filter gear..."
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1A73E8]"
            />
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="px-3 py-1.5 text-xs bg-gray-50 border border-gray-200 rounded-xl font-semibold text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#1A73E8]"
          >
            <option value="featured">Sort by Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>

          <button
            onClick={() => setIsCompareModalOpen(true)}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 border whitespace-nowrap ${
              compareList.length > 0
                ? 'bg-[#4285F4] text-white border-blue-500 shadow-xs'
                : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
            }`}
            title="Compare up to 3 products side-by-side"
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
            <span>Compare ({compareList.length})</span>
          </button>
        </div>

      </div>

      {/* Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-16 bg-gray-50 rounded-3xl border border-gray-200">
          <p className="text-gray-700 font-bold mb-1">No products found</p>
          <p className="text-xs text-gray-500 mb-4">Try clearing your filters or search terms.</p>
          <button
            onClick={() => {
              setSelectedCategory('all');
              setFilterQuery('');
            }}
            className="bg-[#1A73E8] text-white text-xs font-bold py-2.5 px-5 rounded-xl"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

    </div>
  );
};
