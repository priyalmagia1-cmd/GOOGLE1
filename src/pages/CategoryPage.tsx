import React from 'react';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { Sparkles, ArrowLeft } from 'lucide-react';

interface CategoryPageProps {
  categoryId?: string;
  isNewDropsOnly?: boolean;
}

export const CategoryPage: React.FC<CategoryPageProps> = ({ categoryId, isNewDropsOnly }) => {
  const { currentPath, navigate } = useStore();

  const category = categoryId || currentPath.replace('/category/', '');
  const isNewDropPage = isNewDropsOnly || currentPath === '/new-drops';

  const titleMap: Record<string, { title: string; subtitle: string; tag: string }> = {
    'new-drops': {
      title: 'New Drops Collection',
      subtitle: 'The latest Google gear releases with limited availability.',
      tag: 'Google Gear Drop 2026',
    },
    apparel: {
      title: 'Google Apparel',
      subtitle: 'Premium organic cotton hoodies, tees, and everyday wear.',
      tag: 'Apparel Collection',
    },
    accessories: {
      title: 'Google Accessories',
      subtitle: 'Caps, desk pads, wireless charging stands, and pins.',
      tag: 'Lifestyle & Tech',
    },
    bags: {
      title: 'Google Bags & Backpacks',
      subtitle: 'Weatherproof tech commuters, everyday totes, and tech pouches.',
      tag: 'Carry Solutions',
    },
    drinkware: {
      title: 'Google Drinkware',
      subtitle: 'Vacuum stainless steel tumblers and matte ceramic mugs.',
      tag: 'Hydration & Brews',
    },
    gifts: {
      title: 'Google Gifts & Collectibles',
      subtitle: 'Enamel pin boxes and iconic Google items for tech lovers.',
      tag: 'Special Gifts',
    },
  };

  const categoryInfo = titleMap[category] || {
    title: `${category.toUpperCase()} Collection`,
    subtitle: 'Official Google Merchandise Store items.',
    tag: 'Collection',
  };

  const categoryProducts = isNewDropPage
    ? PRODUCTS.filter((p) => p.isNewDrop)
    : PRODUCTS.filter((p) => p.category === category);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      
      {/* Back button */}
      <button
        onClick={() => navigate('/shop')}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-[#1A73E8] mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to All Gear</span>
      </button>

      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-gray-900 via-zinc-800 to-gray-900 text-white rounded-3xl p-8 md:p-12 mb-10 shadow-xl relative overflow-hidden">
        <div className="max-w-2xl relative z-10">
          <span className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-xs text-[#FBBC05] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 fill-[#FBBC05]" />
            {categoryInfo.tag}
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight mb-2">
            {categoryInfo.title}
          </h1>
          <p className="text-sm md:text-base text-gray-300">
            {categoryInfo.subtitle}
          </p>
        </div>
      </div>

      {/* Products Grid */}
      {categoryProducts.length === 0 ? (
        <div className="text-center py-16 bg-gray-50 rounded-3xl border border-gray-200">
          <p className="text-gray-700 font-bold mb-2">No products found in this category</p>
          <button onClick={() => navigate('/shop')} className="bg-[#1A73E8] text-white text-xs font-bold py-2.5 px-5 rounded-xl">
            Explore All Gear
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categoryProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

    </div>
  );
};
