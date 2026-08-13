import React, { useState, useEffect } from 'react';
import { ArrowLeft, Star, ShoppingBag, Heart, Truck, RotateCcw, ShieldCheck, Check, Sparkles, Ruler } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { ga4 } from '../services/ga4';
import { AISizeFinderModal } from '../components/AISizeFinderModal';

interface ProductDetailPageProps {
  productId?: string;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ productId }) => {
  const { currentPath, navigate, addToCart, wishlist, toggleWishlist } = useStore();

  const id = productId || currentPath.replace('/product/', '');
  const product = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0]?.name || '');
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || '');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'features' | 'shipping' | 'returns'>('features');
  const [isSizeFinderOpen, setIsSizeFinderOpen] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors?.[0]?.name || '');
      setSelectedSize(product.sizes?.[0] || '');
      setActiveImageIndex(0);
      setQuantity(1);

      // Track view_item GA4 event
      ga4.track('view_item', {
        currency: 'USD',
        value: product.price,
        items: [
          {
            item_id: product.sku,
            item_name: product.name,
            item_category: product.category,
            price: product.price,
          },
        ],
      });
    }
  }, [id, product]);

  const isWishlisted = wishlist.includes(product.id);

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
  };

  const handleBuyNow = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
    navigate('/checkout');
  };

  const relatedProducts = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      
      {/* Breadcrumb / Back button */}
      <button
        onClick={() => navigate('/shop')}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-[#1A73E8] mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Store</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        
        {/* LEFT: Image Gallery */}
        <div className="lg:col-span-7 space-y-4">
          {/* Main Photo */}
          <div className="aspect-square bg-[#F8F9FA] rounded-3xl overflow-hidden border border-gray-200 relative group shadow-sm">
            <img
              src={product.images[activeImageIndex] || product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
            />

            {product.isNewDrop && (
              <span className="absolute top-4 left-4 bg-[#1A73E8] text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
                <Sparkles className="w-3.5 h-3.5 fill-[#FBBC05] text-[#FBBC05]" />
                NEW DROP 2026
              </span>
            )}
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all flex-shrink-0 bg-gray-50 ${
                    activeImageIndex === idx ? 'border-[#1A73E8] scale-102 shadow-sm' : 'border-gray-200 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`${product.name} angle ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT: Product Details & Controls */}
        <div className="lg:col-span-5 space-y-6">
          
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-[#1A73E8] uppercase tracking-wider">
                {product.categoryLabel} / {product.sku}
              </span>
              <div className="flex items-center gap-1.5 text-amber-500">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span className="font-bold text-sm text-gray-900">{product.rating}</span>
                <span className="text-xs text-gray-400 font-normal">({product.reviewCount} reviews)</span>
              </div>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-[#202124] tracking-tight leading-snug">
              {product.name}
            </h1>

            <p className="text-sm font-medium text-gray-500 mt-1">
              {product.subtitle}
            </p>

            <div className="flex items-baseline gap-3 my-4">
              <span className="text-3xl font-black text-[#202124]">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span className="text-base text-gray-400 line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
              <span className="text-xs font-bold text-[#34A853] bg-green-50 px-2.5 py-0.5 rounded-md">
                In Stock & Ready to Ship
              </span>
            </div>

            <p className="text-sm text-gray-600 leading-relaxed border-t border-b border-gray-100 py-4">
              {product.description}
            </p>
          </div>

          {/* Color Selector */}
          {product.colors && product.colors.length > 0 && (
            <div>
              <label className="block text-xs font-bold text-gray-800 uppercase tracking-wider mb-2">
                Color: <span className="text-[#1A73E8]">{selectedColor}</span>
              </label>
              <div className="flex gap-2.5">
                {product.colors.map((col) => (
                  <button
                    key={col.name}
                    onClick={() => setSelectedColor(col.name)}
                    className={`w-9 h-9 rounded-full ${col.bgClass} flex items-center justify-center transition-all ${
                      selectedColor === col.name ? 'ring-2 ring-offset-2 ring-[#1A73E8] scale-110' : 'opacity-80 hover:opacity-100'
                    }`}
                    title={col.name}
                  >
                    {selectedColor === col.name && <Check className="w-4 h-4 text-white drop-shadow-xs" />}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Size Selector */}
          {product.sizes && product.sizes.length > 0 && (
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold text-gray-800 uppercase tracking-wider">
                  Size: <span className="text-[#1A73E8]">{selectedSize}</span>
                </label>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setIsSizeFinderOpen(true)}
                    className="text-[11px] font-extrabold text-[#4285F4] hover:text-[#3367D6] flex items-center gap-1 bg-blue-50/80 hover:bg-blue-100/80 px-2.5 py-1 rounded-full border border-blue-200/60 transition-colors shadow-2xs"
                    title="Find your best fitting size based on height & weight"
                  >
                    <Sparkles className="w-3 h-3 text-[#FBBC05]" />
                    <span>AI Size Finder</span>
                  </button>

                  <button
                    onClick={() => setIsSizeFinderOpen(true)}
                    className="text-[11px] text-gray-500 hover:text-gray-800 hover:underline cursor-pointer font-semibold"
                  >
                    Size Guide
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`px-4 py-2 text-xs font-bold rounded-xl border transition-all ${
                      selectedSize === sz
                        ? 'bg-[#202124] text-white border-black shadow-sm'
                        : 'bg-white text-gray-800 border-gray-200 hover:border-gray-400'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity Selector */}
          <div className="flex items-center gap-4">
            <label className="text-xs font-bold text-gray-800 uppercase tracking-wider">Quantity:</label>
            <div className="flex items-center border border-gray-300 rounded-xl">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-3.5 py-1.5 text-gray-600 hover:bg-gray-100 font-bold rounded-l-xl text-base"
              >
                -
              </button>
              <span className="px-4 text-sm font-bold text-gray-900">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-3.5 py-1.5 text-gray-600 hover:bg-gray-100 font-bold rounded-r-xl text-base"
              >
                +
              </button>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="space-y-3 pt-2">
            <div className="flex gap-3">
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-[#1A73E8] hover:bg-[#1557b0] text-white font-bold py-4 px-6 rounded-2xl shadow-md transition-all flex items-center justify-center gap-2 text-sm md:text-base tracking-wide"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>ADD TO CART</span>
              </button>

              <button
                onClick={() => toggleWishlist(product.id)}
                className={`p-4 rounded-2xl border transition-all ${
                  isWishlisted
                    ? 'border-red-200 bg-red-50 text-[#EA4335]'
                    : 'border-gray-200 hover:bg-gray-50 text-gray-600'
                }`}
                aria-label="Save to wishlist"
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-[#EA4335]' : ''}`} />
              </button>
            </div>

            <button
              onClick={handleBuyNow}
              className="w-full bg-[#202124] hover:bg-black text-white font-bold py-4 px-6 rounded-2xl transition-all text-sm tracking-wide"
            >
              BUY NOW WITH EXPRESS CHECKOUT
            </button>
          </div>

          {/* Tabs: Specifications / Shipping / Returns */}
          <div className="border-t border-gray-200 pt-6">
            <div className="flex border-b border-gray-200 gap-6 text-xs font-bold text-gray-500 mb-4">
              <button
                onClick={() => setActiveTab('features')}
                className={`pb-2 border-b-2 transition-colors ${
                  activeTab === 'features' ? 'border-[#1A73E8] text-[#1A73E8]' : 'border-transparent'
                }`}
              >
                Features & Specs
              </button>
              <button
                onClick={() => setActiveTab('shipping')}
                className={`pb-2 border-b-2 transition-colors ${
                  activeTab === 'shipping' ? 'border-[#1A73E8] text-[#1A73E8]' : 'border-transparent'
                }`}
              >
                Shipping Info
              </button>
              <button
                onClick={() => setActiveTab('returns')}
                className={`pb-2 border-b-2 transition-colors ${
                  activeTab === 'returns' ? 'border-[#1A73E8] text-[#1A73E8]' : 'border-transparent'
                }`}
              >
                Returns Policy
              </button>
            </div>

            {activeTab === 'features' && (
              <ul className="space-y-2 text-xs text-gray-600">
                {product.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#34A853] flex-shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            )}

            {activeTab === 'shipping' && (
              <div className="text-xs text-gray-600 space-y-2">
                <p className="flex items-center gap-2 font-semibold text-gray-800">
                  <Truck className="w-4 h-4 text-[#1A73E8]" /> Free Shipping over $75 USD
                </p>
                <p>Standard delivery: 3–5 business days within contiguous US.</p>
                <p>Express 2-day delivery available at checkout.</p>
              </div>
            )}

            {activeTab === 'returns' && (
              <div className="text-xs text-gray-600 space-y-2">
                <p className="flex items-center gap-2 font-semibold text-gray-800">
                  <RotateCcw className="w-4 h-4 text-[#EA4335]" /> 30-Day Hassle-Free Returns
                </p>
                <p>Unworn items with original tags qualify for full refund within 30 days of delivery.</p>
              </div>
            )}
          </div>

        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-20 pt-12 border-t border-gray-200">
          <h2 className="text-2xl font-bold text-[#202124] mb-8">
            You Might Also Like
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}

      {/* AI Size Finder Modal */}
      <AISizeFinderModal
        isOpen={isSizeFinderOpen}
        onClose={() => setIsSizeFinderOpen(false)}
        productName={product.name}
        category={product.categoryLabel}
        availableSizes={product.sizes || []}
        onSelectSize={(size) => setSelectedSize(size)}
      />
    </div>
  );
};
