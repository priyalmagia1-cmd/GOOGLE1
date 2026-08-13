import React, { useState } from 'react';
import { X, ArrowLeftRight, Check, Star, ShoppingBag, Plus, Trash2, ShieldCheck, Sparkles, AlertCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { Product } from '../types';

export const CompareModal: React.FC = () => {
  const {
    compareList,
    removeFromCompare,
    clearCompare,
    isCompareModalOpen,
    setIsCompareModalOpen,
    addToCart,
    toggleCompare,
    navigate,
  } = useStore();

  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerQuery, setPickerQuery] = useState('');

  if (!isCompareModalOpen) return null;

  const comparedProducts = PRODUCTS.filter((p) => compareList.includes(p.id));
  const availableToAdd = PRODUCTS.filter((p) => !compareList.includes(p.id) && 
    (p.name.toLowerCase().includes(pickerQuery.toLowerCase()) || p.category.toLowerCase().includes(pickerQuery.toLowerCase()))
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-sm overflow-y-auto animate-fadeIn">
      
      <div className="bg-white rounded-3xl border border-gray-200 shadow-2xl w-full max-w-6xl max-h-[92vh] flex flex-col overflow-hidden my-auto">
        
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/80">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-xl text-[#4285F4]">
              <ArrowLeftRight className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-[#202124] tracking-tight">
                Product Comparison
              </h2>
              <p className="text-xs text-gray-500">
                Compare specs, pricing, sizes, and colors side-by-side ({comparedProducts.length}/3 selected)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {comparedProducts.length > 0 && (
              <button
                onClick={clearCompare}
                className="text-xs text-gray-500 hover:text-red-500 font-semibold px-3 py-1.5 rounded-lg border border-gray-200 hover:border-red-200 transition-colors"
              >
                Clear All
              </button>
            )}

            <button
              onClick={() => setIsCompareModalOpen(false)}
              className="p-2 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-200 transition-colors"
              aria-label="Close comparison"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {comparedProducts.length === 0 ? (
            <div className="text-center py-16 max-w-md mx-auto space-y-4">
              <div className="w-16 h-16 bg-blue-50 text-[#4285F4] rounded-full flex items-center justify-center mx-auto">
                <ArrowLeftRight className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-extrabold text-gray-900">No products selected for comparison</h3>
              <p className="text-xs text-gray-500">
                Click the compare button (<ArrowLeftRight className="w-3 h-3 inline text-[#4285F4]" />) on any product card in the store to compare up to 3 items side-by-side.
              </p>
              <button
                onClick={() => setIsCompareModalOpen(false)}
                className="bg-[#4285F4] text-white text-xs font-bold py-3 px-6 rounded-full hover:bg-blue-600 transition-colors"
              >
                Browse Store Products
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
              
              {/* Product Columns */}
              {comparedProducts.map((product) => (
                <div key={product.id} className="bg-white rounded-2xl border border-gray-200 p-5 shadow-xs relative space-y-5 flex flex-col justify-between">
                  
                  {/* Top Remove Button */}
                  <button
                    onClick={() => removeFromCompare(product.id)}
                    className="absolute top-3 right-3 p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors z-10"
                    title="Remove from comparison"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  {/* 1. Header & Image */}
                  <div className="space-y-3">
                    <div className="aspect-square bg-[#F8F9FA] rounded-2xl overflow-hidden border border-gray-100 relative group">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {product.isNewDrop && (
                        <span className="absolute top-2 left-2 bg-[#34A853] text-white text-[9px] font-black px-2 py-0.5 rounded-md uppercase">
                          NEW DROP
                        </span>
                      )}
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-[#4285F4] uppercase tracking-wider block">
                        {product.categoryLabel}
                      </span>
                      <h3
                        onClick={() => {
                          setIsCompareModalOpen(false);
                          navigate(`/product/${product.id}`);
                        }}
                        className="font-extrabold text-[#202124] text-base leading-snug hover:text-[#4285F4] transition-colors cursor-pointer line-clamp-2"
                      >
                        {product.name}
                      </h3>
                      <p className="text-xs text-gray-500 line-clamp-1">{product.subtitle}</p>
                    </div>

                    {/* Price & Add to Cart */}
                    <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
                      <div>
                        <span className="text-xl font-black text-[#202124]">
                          ${product.price.toFixed(2)}
                        </span>
                        {product.originalPrice && (
                          <span className="text-xs text-gray-400 line-through ml-2">
                            ${product.originalPrice.toFixed(2)}
                          </span>
                        )}
                      </div>

                      <button
                        onClick={() => addToCart(product)}
                        className="bg-[#202124] hover:bg-[#4285F4] text-white text-xs font-bold py-2 px-3.5 rounded-xl transition-colors flex items-center gap-1.5 shadow-xs"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Add to Cart</span>
                      </button>
                    </div>
                  </div>

                  {/* 2. Specs List */}
                  <div className="space-y-4 pt-4 border-t border-gray-100 text-xs">
                    
                    {/* Stock Status */}
                    <div className="flex justify-between items-center py-1 border-b border-gray-50">
                      <span className="font-semibold text-gray-500">Availability:</span>
                      <span className="font-bold text-[#34A853] bg-green-50 px-2 py-0.5 rounded-md text-[11px]">
                        In Stock
                      </span>
                    </div>

                    {/* Rating */}
                    <div className="flex justify-between items-center py-1 border-b border-gray-50">
                      <span className="font-semibold text-gray-500">Rating:</span>
                      <div className="flex items-center gap-1 font-bold text-gray-900">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span>{product.rating}</span>
                        <span className="text-gray-400 font-normal">({product.reviewCount})</span>
                      </div>
                    </div>

                    {/* SKU */}
                    <div className="flex justify-between items-center py-1 border-b border-gray-50">
                      <span className="font-semibold text-gray-500">SKU Code:</span>
                      <span className="font-mono text-gray-800 text-[11px] font-bold">{product.sku}</span>
                    </div>

                    {/* Colors */}
                    <div className="py-1 border-b border-gray-50 space-y-1">
                      <span className="font-semibold text-gray-500 block">Colors:</span>
                      <div className="flex flex-wrap gap-1.5 pt-0.5">
                        {product.colors?.map((c) => (
                          <div key={c.name} className="flex items-center gap-1 bg-gray-50 px-2 py-0.5 rounded-full border border-gray-200 text-[10px]">
                            <span className={`w-2.5 h-2.5 rounded-full ${c.bgClass}`} />
                            <span className="font-medium text-gray-700">{c.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Sizes */}
                    <div className="py-1 border-b border-gray-50 space-y-1">
                      <span className="font-semibold text-gray-500 block">Sizes Available:</span>
                      <div className="flex flex-wrap gap-1 pt-0.5">
                        {product.sizes ? (
                          product.sizes.map((s) => (
                            <span key={s} className="bg-gray-100 text-gray-800 px-2 py-0.5 rounded-md font-bold text-[10px]">
                              {s}
                            </span>
                          ))
                        ) : (
                          <span className="text-gray-400 italic">One Size / Standard</span>
                        )}
                      </div>
                    </div>

                    {/* Key Features */}
                    <div className="py-1 space-y-1">
                      <span className="font-semibold text-gray-500 block">Key Features:</span>
                      <ul className="space-y-1 pt-1 text-gray-600 text-[11px]">
                        {product.features.map((f, idx) => (
                          <li key={idx} className="flex items-start gap-1.5">
                            <Check className="w-3.5 h-3.5 text-[#34A853] flex-shrink-0 mt-0.5" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>

                </div>
              ))}

              {/* Slot to Add More Products (up to 3) */}
              {comparedProducts.length < 3 && (
                <div className="bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 p-6 text-center flex flex-col items-center justify-center min-h-[380px] space-y-4">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#4285F4] shadow-xs">
                    <Plus className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm">Add Product to Compare</h4>
                    <p className="text-xs text-gray-500 mt-0.5">Select another Google Gear item to compare side-by-side</p>
                  </div>

                  {!pickerOpen ? (
                    <button
                      onClick={() => setPickerOpen(true)}
                      className="bg-white hover:bg-gray-100 text-[#4285F4] border border-blue-200 font-bold text-xs py-2.5 px-5 rounded-full shadow-xs transition-colors"
                    >
                      + Choose Product
                    </button>
                  ) : (
                    <div className="w-full space-y-3 bg-white p-3 rounded-2xl border border-gray-200 text-left shadow-sm">
                      <input
                        type="text"
                        placeholder="Search product..."
                        value={pickerQuery}
                        onChange={(e) => setPickerQuery(e.target.value)}
                        className="w-full px-3 py-1.5 text-xs border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#4285F4]"
                      />
                      <div className="max-h-48 overflow-y-auto space-y-1 divide-y divide-gray-50">
                        {availableToAdd.slice(0, 5).map((p) => (
                          <div
                            key={p.id}
                            onClick={() => {
                              toggleCompare(p.id);
                              setPickerOpen(false);
                              setPickerQuery('');
                            }}
                            className="p-2 hover:bg-blue-50/60 rounded-xl cursor-pointer flex items-center justify-between text-xs transition-colors"
                          >
                            <div className="flex items-center gap-2">
                              <img src={p.images[0]} alt={p.name} className="w-8 h-8 object-cover rounded-lg bg-gray-100" />
                              <div>
                                <p className="font-bold text-gray-900 line-clamp-1">{p.name}</p>
                                <p className="text-[10px] text-gray-500">${p.price.toFixed(2)}</p>
                              </div>
                            </div>
                            <span className="text-[#4285F4] font-bold text-[11px]">+ Add</span>
                          </div>
                        ))}
                      </div>
                      <button
                        onClick={() => setPickerOpen(false)}
                        className="w-full text-center text-xs text-gray-400 hover:text-gray-700 py-1"
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              )}

            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-gray-100 bg-gray-50/80 flex justify-between items-center text-xs text-gray-500">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#34A853]" />
            <span>Official Google Merchandise Store specs & availability</span>
          </div>

          <button
            onClick={() => setIsCompareModalOpen(false)}
            className="bg-[#202124] text-white font-bold py-2 px-5 rounded-full hover:bg-black transition-colors"
          >
            Close Window
          </button>
        </div>

      </div>

    </div>
  );
};
