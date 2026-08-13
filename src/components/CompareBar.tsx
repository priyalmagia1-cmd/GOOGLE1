import React from 'react';
import { ArrowLeftRight, X, Trash2, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';

export const CompareBar: React.FC = () => {
  const { compareList, removeFromCompare, clearCompare, setIsCompareModalOpen } = useStore();

  if (compareList.length === 0) return null;

  const compareProducts = PRODUCTS.filter((p) => compareList.includes(p.id));

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 w-11/12 max-w-2xl bg-[#202124]/95 backdrop-blur-md text-white rounded-2xl p-3 sm:p-4 shadow-2xl border border-gray-700/80 transition-all duration-300 animate-slideUp">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        
        {/* Left: Product Thumbnails */}
        <div className="flex items-center gap-3 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#FBBC05] uppercase tracking-wider whitespace-nowrap pr-2 border-r border-gray-700">
            <ArrowLeftRight className="w-4 h-4 text-[#4285F4]" />
            <span>Compare ({compareList.length}/3)</span>
          </div>

          <div className="flex items-center gap-2">
            {compareProducts.map((p) => (
              <div key={p.id} className="relative group flex-shrink-0">
                <img
                  src={p.images[0]}
                  alt={p.name}
                  className="w-10 h-10 object-cover rounded-xl bg-gray-800 border border-gray-600"
                />
                <button
                  onClick={() => removeFromCompare(p.id)}
                  className="absolute -top-1.5 -right-1.5 bg-[#EA4335] text-white p-0.5 rounded-full opacity-90 hover:opacity-100 transition-opacity"
                  title={`Remove ${p.name}`}
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}

            {/* Empty Slots */}
            {Array.from({ length: 3 - compareProducts.length }).map((_, i) => (
              <div
                key={i}
                className="w-10 h-10 rounded-xl border border-dashed border-gray-600 flex items-center justify-center text-gray-500 text-xs font-mono"
              >
                +
              </div>
            ))}
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          <button
            onClick={clearCompare}
            className="text-xs text-gray-400 hover:text-white px-2 py-1.5 transition-colors font-medium"
            title="Clear comparison list"
          >
            Clear
          </button>

          <button
            onClick={() => setIsCompareModalOpen(true)}
            className="bg-[#4285F4] hover:bg-blue-600 text-white text-xs font-bold py-2.5 px-4 rounded-xl transition-all flex items-center gap-1.5 shadow-md whitespace-nowrap"
          >
            <span>Compare Side-by-Side</span>
            <ArrowLeftRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
};
