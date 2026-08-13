import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, Flame, Gift, Package, Layers, ShieldCheck, Tag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS, LOOK_BUNDLES } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { GoogleVibe } from '../types';
import { ga4 } from '../services/ga4';

export const HomePage: React.FC = () => {
  const { navigate, setIsDropAlertOpen, addToCart, activeVibe, setActiveVibe } = useStore();

  // Functional JS Countdown Timer for Section 6
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 14,
    minutes: 36,
    seconds: 22,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Filtered products for "What's Your Google Vibe?"
  const vibeProducts = activeVibe
    ? PRODUCTS.filter((p) => p.vibes.includes(activeVibe as GoogleVibe))
    : PRODUCTS.filter((p) => p.isNewDrop || p.isTrending);

  const newDropProducts = PRODUCTS.filter((p) => p.isNewDrop).slice(0, 6);
  const trendingProducts = PRODUCTS.filter((p) => p.isTrending || p.isBestSeller);
  const limitedDropProducts = PRODUCTS.filter((p) => p.isLimitedDrop);

  const categories = [
    {
      id: 'apparel',
      name: 'APPAREL',
      desc: 'T-shirts, hoodies and everyday wear.',
      image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80',
      tag: 'Fresh Threads',
    },
    {
      id: 'accessories',
      name: 'ACCESSORIES',
      desc: 'Caps, badges and lifestyle accessories.',
      image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=800&q=80',
      tag: 'Everyday Essentials',
    },
    {
      id: 'bags',
      name: 'BAGS',
      desc: 'Backpacks, totes and everyday carry.',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
      tag: 'Tech Commute',
    },
    {
      id: 'drinkware',
      name: 'DRINKWARE',
      desc: 'Mugs, bottles and tumblers.',
      image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80',
      tag: 'Hydration',
    },
    {
      id: 'gifts',
      name: 'GIFTS',
      desc: 'Google gear for every occasion.',
      image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=800&q=80',
      tag: 'Special Collector',
    },
  ];

  return (
    <div className="space-y-16 md:space-y-24 pb-16 overflow-hidden">
      
      {/* 4. HERO SECTION — GOOGLE GEAR DROP */}
      <section className="relative pt-8 pb-16 md:pt-16 md:pb-24 bg-gradient-to-b from-[#F8F9FA] via-white to-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Hero Content */}
            <div className="lg:col-span-6 space-y-6">
              
              {/* Campaign Label */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-[#1A73E8] text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#FBBC05] fill-[#FBBC05]" />
                <span>GOOGLE GEAR DROP / 2026</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#202124] tracking-tight leading-[1.08]">
                THE LATEST <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1A73E8] via-[#EA4335] to-[#FBBC05]">
                  GOOGLE GEAR
                </span> <br />
                HAS LANDED.
              </h1>

              {/* Subheading */}
              <p className="text-base sm:text-lg text-gray-600 max-w-xl font-normal leading-relaxed">
                Discover fresh Google merchandise designed for your everyday desk, commute, campus, and life. Premium organic cotton, technical hardware, and iconic Google color accents.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <button
                  onClick={() => {
                    ga4.track('campaign_cta_click', {
                      cta_text: 'SHOP THE DROP',
                      cta_location: 'hero_primary',
                    });
                    navigate('/new-drops');
                  }}
                  className="bg-[#1A73E8] hover:bg-[#1557b0] text-white font-bold py-4 px-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 text-sm md:text-base tracking-wide group"
                >
                  <span>SHOP THE DROP</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => {
                    ga4.track('campaign_cta_click', {
                      cta_text: 'EXPLORE ALL GEAR',
                      cta_location: 'hero_secondary',
                    });
                    navigate('/shop');
                  }}
                  className="bg-white hover:bg-gray-50 text-[#202124] border border-gray-300 font-bold py-4 px-8 rounded-2xl transition-colors text-sm md:text-base text-center"
                >
                  EXPLORE ALL GEAR
                </button>
              </div>

              {/* Value Badges */}
              <div className="pt-6 border-t border-gray-100 flex items-center gap-6 text-xs text-gray-500 font-medium">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#34A853]" />
                  <span>Official Google Store</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Package className="w-4 h-4 text-[#1A73E8]" />
                  <span>Free Shipping over $75</span>
                </div>
              </div>

            </div>

            {/* Right Hero Visual */}
            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                
                {/* Background Google color glow */}
                <div className="absolute -top-10 -left-10 w-72 h-72 bg-blue-100/60 rounded-full blur-3xl -z-10" />
                <div className="absolute -bottom-10 -right-10 w-72 h-72 bg-amber-100/60 rounded-full blur-3xl -z-10" />

                {/* Main Hero Card */}
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-gray-200 bg-white p-3 group">
                  <img
                    src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=1200&q=80"
                    alt="Google Gear Drop Showcase"
                    className="w-full h-[420px] object-cover rounded-2xl group-hover:scale-103 transition-transform duration-700"
                  />

                  {/* Floating Overlay Card 1 */}
                  <div className="absolute top-8 left-8 bg-white/90 backdrop-blur-md p-3.5 rounded-2xl shadow-xl border border-white/80 max-w-[200px] hidden sm:block animate-fadeIn">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="w-2 h-2 rounded-full bg-[#EA4335]" />
                      <span className="text-[10px] font-bold text-gray-500 uppercase">FEATURED DROP</span>
                    </div>
                    <p className="text-xs font-bold text-gray-900 line-clamp-1">Google Minimal Hoodie</p>
                    <p className="text-xs font-extrabold text-[#1A73E8]">$68.00</p>
                  </div>

                  {/* Floating Overlay Card 2 */}
                  <div className="absolute bottom-8 right-8 bg-[#202124] text-white p-4 rounded-2xl shadow-xl border border-gray-700 max-w-[220px] animate-fadeIn">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#FBBC05] mb-1">
                      <Flame className="w-4 h-4 fill-[#FBBC05]" />
                      <span>LIMITED EDITION</span>
                    </div>
                    <p className="text-xs font-semibold text-gray-200">2026 Season Collection</p>
                    <span className="text-[10px] text-gray-400">Available while supplies last</span>
                  </div>

                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. NEW DROP SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#1A73E8] uppercase tracking-wider mb-1">
              <Sparkles className="w-4 h-4 text-[#FBBC05] fill-[#FBBC05]" />
              <span>FRESH RELEASE</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#202124] tracking-tight">
              NEW DROP
            </h2>
            <p className="text-sm text-gray-600 mt-1 max-w-lg">
              Fresh gear. Limited availability. Your chance to grab the latest Google merchandise.
            </p>
          </div>

          <button
            onClick={() => {
              ga4.track('new_drop_click', { source: 'section_header' });
              navigate('/new-drops');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1A73E8] hover:text-[#1557b0] transition-colors group self-start md:self-auto"
          >
            <span>View All New Drops</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* 6 Featured Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {newDropProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 6. DROP COUNTDOWN (CAMPAIGN URGENCY) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-[#202124] via-[#2d2f34] to-[#202124] text-white rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden border border-gray-800">
          
          {/* Subtle Google color bar top */}
          <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#4285F4] via-[#EA4335] via-[#FBBC05] to-[#34A853]" />

          <div className="max-w-3xl mx-auto text-center space-y-6">
            
            <div className="inline-block bg-white/10 text-[#FBBC05] px-3.5 py-1 rounded-full text-xs font-bold tracking-widest uppercase border border-white/10">
              NEXT DROP COUNTDOWN
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight">
              NEXT DROP IN
            </h2>

            {/* Countdown Blocks */}
            <div className="grid grid-cols-4 gap-3 sm:gap-6 max-w-lg mx-auto py-2">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 sm:p-4 border border-white/10 text-center">
                <span className="block text-2xl sm:text-4xl font-black font-mono text-[#FBBC05]">
                  {String(timeLeft.days).padStart(2, '0')}
                </span>
                <span className="text-[10px] sm:text-xs font-semibold text-gray-300 uppercase tracking-wider block mt-1">
                  Days
                </span>
              </div>

              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 sm:p-4 border border-white/10 text-center">
                <span className="block text-2xl sm:text-4xl font-black font-mono text-white">
                  {String(timeLeft.hours).padStart(2, '0')}
                </span>
                <span className="text-[10px] sm:text-xs font-semibold text-gray-300 uppercase tracking-wider block mt-1">
                  Hours
                </span>
              </div>

              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 sm:p-4 border border-white/10 text-center">
                <span className="block text-2xl sm:text-4xl font-black font-mono text-white">
                  {String(timeLeft.minutes).padStart(2, '0')}
                </span>
                <span className="text-[10px] sm:text-xs font-semibold text-gray-300 uppercase tracking-wider block mt-1">
                  Minutes
                </span>
              </div>

              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 sm:p-4 border border-white/10 text-center">
                <span className="block text-2xl sm:text-4xl font-black font-mono text-[#4285F4]">
                  {String(timeLeft.seconds).padStart(2, '0')}
                </span>
                <span className="text-[10px] sm:text-xs font-semibold text-gray-300 uppercase tracking-wider block mt-1">
                  Seconds
                </span>
              </div>
            </div>

            <p className="text-sm text-gray-300 font-medium">
              Stay tuned for the next Google Gear Drop. Be the first to receive drop alert codes.
            </p>

            <div>
              <button
                onClick={() => {
                  ga4.track('campaign_cta_click', {
                    cta_text: 'GET DROP ALERTS',
                    cta_location: 'countdown_banner',
                  });
                  setIsDropAlertOpen(true);
                }}
                className="bg-[#1A73E8] hover:bg-white hover:text-gray-900 text-white font-bold py-4 px-8 rounded-2xl transition-all duration-300 shadow-xl text-sm tracking-wide uppercase inline-flex items-center gap-2"
              >
                <span>GET DROP ALERTS</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* 7. SHOP BY CATEGORY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-xs font-bold text-[#1A73E8] uppercase tracking-widest block mb-1">
            EXPLORE COLLECTIONS
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#202124] tracking-tight">
            FIND YOUR GEAR
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.id}
              onClick={() => navigate(`/category/${cat.id}`)}
              className="group relative bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col h-72"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-6 text-white">
                <span className="text-[10px] font-bold bg-white/20 backdrop-blur-xs text-white px-2.5 py-1 rounded-full uppercase tracking-wider self-start mb-2 border border-white/20">
                  {cat.tag}
                </span>
                <h3 className="text-xl font-black text-white tracking-tight mb-1">
                  {cat.name}
                </h3>
                <p className="text-xs text-gray-200 line-clamp-1 mb-3">
                  {cat.desc}
                </p>
                <div className="flex items-center text-xs font-bold text-[#FBBC05] group-hover:translate-x-1 transition-transform">
                  <span>SHOP NOW →</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. TRENDING NOW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#EA4335] uppercase tracking-wider mb-1">
              <Flame className="w-4 h-4 fill-[#EA4335]" />
              <span>POPULAR DEMAND</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#202124] tracking-tight">
              TRENDING NOW 🔥
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              The gear everyone is checking out right now.
            </p>
          </div>

          <button
            onClick={() => navigate('/shop')}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1A73E8] hover:text-[#1557b0] transition-colors"
          >
            <span>View All Products →</span>
          </button>
        </div>

        {/* Horizontal Carousel */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trendingProducts.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 9. SHOP THE DROP (CAMPAIGN FEATURED LIFESTYLE) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#F8F9FA] rounded-3xl border border-gray-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
          
          {/* Left Lifestyle Image */}
          <div className="lg:col-span-6 h-80 lg:h-[480px]">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80"
              alt="Google Gear Drop Lifestyle"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right Text Block */}
          <div className="lg:col-span-6 p-8 md:p-12 space-y-6">
            <span className="text-xs font-bold text-[#1A73E8] uppercase tracking-widest block">
              CAMPAIGN COLLECTION
            </span>

            <h2 className="text-3xl sm:text-4xl font-black text-[#202124] tracking-tight leading-tight">
              THE GOOGLE GEAR DROP
            </h2>

            <p className="text-lg font-medium text-gray-800 space-y-1">
              <span className="block">Built for your desk.</span>
              <span className="block">Your campus.</span>
              <span className="block">Your commute.</span>
              <span className="block font-bold text-[#1A73E8]">Your everyday.</span>
            </p>

            <p className="text-sm text-gray-600 leading-relaxed max-w-md">
              From water-resistant rolltop backpacks to heavy fleece cotton hoodies, each piece in the Google Gear Drop is engineered to elevate your daily routine with clean aesthetics and durable craftsmanship.
            </p>

            <div>
              <button
                onClick={() => {
                  ga4.track('campaign_cta_click', {
                    cta_text: 'EXPLORE THE COLLECTION',
                    cta_location: 'shop_the_drop_lifestyle',
                  });
                  navigate('/shop');
                }}
                className="bg-[#202124] hover:bg-[#1A73E8] text-white font-bold py-4 px-8 rounded-2xl shadow-md transition-all text-sm tracking-wide inline-flex items-center gap-2"
              >
                <span>EXPLORE THE COLLECTION →</span>
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 10. COMPLETE YOUR LOOK (MERCHANDISING BUNDLES) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-xs font-bold text-[#34A853] uppercase tracking-widest block mb-1">
            MATCHING GEAR
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#202124] tracking-tight">
            COMPLETE YOUR GOOGLE LOOK
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            Build your everyday Google look and save up to 20% on curated bundles.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {LOOK_BUNDLES.map((bundle) => {
            const bundleTotal = bundle.products.reduce((a, b) => a + b.price, 0);
            const discountedTotal = bundleTotal * (1 - bundle.discountPercent / 100);

            return (
              <div
                key={bundle.id}
                className="bg-white rounded-3xl border border-gray-200 p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="text-xs font-bold bg-green-100 text-[#34A853] px-3 py-1 rounded-full uppercase tracking-wider">
                        SAVE {bundle.discountPercent}% BUNDLE
                      </span>
                      <h3 className="text-xl font-bold text-gray-900 mt-2">{bundle.title}</h3>
                      <p className="text-xs text-gray-500">{bundle.tagline}</p>
                    </div>

                    <div className="text-right">
                      <span className="text-xs text-gray-400 line-through block">
                        ${bundleTotal.toFixed(2)}
                      </span>
                      <span className="text-2xl font-black text-[#1A73E8]">
                        ${discountedTotal.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  {/* Bundled Items Preview */}
                  <div className="grid grid-cols-3 gap-3 my-6">
                    {bundle.products.map((item) => (
                      <div key={item.id} className="bg-gray-50 p-2.5 rounded-2xl border border-gray-100 text-center">
                        <img
                          src={item.images[0]}
                          alt={item.name}
                          className="w-full h-24 object-cover rounded-xl mb-2 bg-white"
                        />
                        <p className="text-[11px] font-semibold text-gray-900 line-clamp-1">{item.name}</p>
                        <p className="text-[10px] text-gray-500 font-bold">${item.price.toFixed(2)}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => {
                    bundle.products.forEach((p) => addToCart(p));
                    ga4.track('campaign_cta_click', {
                      cta_text: 'SHOP THE LOOK',
                      bundle_id: bundle.id,
                    });
                  }}
                  className="w-full bg-[#1A73E8] hover:bg-[#1557b0] text-white font-bold py-3.5 px-4 rounded-xl transition-colors text-sm tracking-wide flex items-center justify-center gap-2"
                >
                  <span>SHOP THE LOOK (${discountedTotal.toFixed(2)}) →</span>
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* 11. PERSONALIZED PRODUCT DISCOVERY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-blue-50/50 rounded-3xl border border-blue-100 p-8 md:p-12 text-center">
          
          <span className="text-xs font-bold text-[#1A73E8] uppercase tracking-widest block mb-1">
            INTERACTIVE FINDER
          </span>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#202124] tracking-tight mb-2">
            WHAT'S YOUR GOOGLE VIBE?
          </h2>

          <p className="text-sm text-gray-600 max-w-md mx-auto mb-8">
            Tell us what you're looking for and discover your gear in seconds.
          </p>

          {/* Vibe Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {[
              { id: 'colorful', label: '🎨 Colorful & Fun' },
              { id: 'tech', label: '💻 Tech & Minimal' },
              { id: 'essentials', label: '🎒 Everyday Essentials' },
              { id: 'gift', label: '🎁 Looking for a Gift' },
              { id: 'trending', label: '🔥 Trending Gear' },
            ].map((btn) => (
              <button
                key={btn.id}
                onClick={() => {
                  setActiveVibe(activeVibe === btn.id ? null : btn.id);
                  ga4.track('select_item', { trigger: 'vibe_filter', vibe: btn.id });
                }}
                className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all shadow-xs ${
                  activeVibe === btn.id
                    ? 'bg-[#1A73E8] text-white shadow-md scale-105'
                    : 'bg-white text-gray-800 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          {/* Vibe Results Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
            {vibeProducts.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

        </div>
      </section>

      {/* 12. LIMITED DROP SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-br from-zinc-900 via-black to-zinc-900 text-white p-8 md:p-12 shadow-2xl border border-zinc-800 overflow-hidden">
          
          {/* Subtle Google Color Gradient Accents */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-blue-600/30 via-red-600/20 to-transparent blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-block bg-red-500/20 text-[#EA4335] px-3.5 py-1 rounded-full text-xs font-bold tracking-widest uppercase border border-red-500/30">
                LIMITED EDITION
              </span>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
                LIMITED DROP
              </h2>

              <p className="text-xl font-bold text-amber-400">
                Once it's gone, it's gone.
              </p>

              <p className="text-xs text-gray-300 leading-relaxed max-w-sm">
                Special edition Google Tensor Bomber Jackets and Enamel Pin Collector Boxes strictly produced in limited runs for the 2026 Gear Drop.
              </p>

              <button
                onClick={() => {
                  ga4.track('campaign_cta_click', {
                    cta_text: 'GRAB THE DROP',
                    cta_location: 'limited_drop_banner',
                  });
                  navigate('/new-drops');
                }}
                className="bg-[#EA4335] hover:bg-red-600 text-white font-bold py-3.5 px-7 rounded-xl transition-all shadow-lg text-sm tracking-wide uppercase inline-flex items-center gap-2"
              >
                <span>GRAB THE DROP →</span>
              </button>
            </div>

            {/* Limited Item Display Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {limitedDropProducts.map((product) => (
                <div key={product.id} className="bg-zinc-800/80 p-4 rounded-2xl border border-zinc-700/80 flex flex-col justify-between">
                  <div>
                    <img src={product.images[0]} alt={product.name} className="w-full h-36 object-cover rounded-xl mb-3 bg-zinc-900" />
                    <span className="text-[10px] text-red-400 font-bold uppercase">{product.categoryLabel}</span>
                    <h4 className="text-sm font-bold text-white line-clamp-1">{product.name}</h4>
                    <p className="text-xs text-gray-400 font-extrabold mt-1">${product.price.toFixed(2)}</p>
                  </div>
                  <button
                    onClick={() => addToCart(product)}
                    className="w-full mt-3 bg-white text-gray-900 hover:bg-[#1A73E8] hover:text-white font-bold text-xs py-2 px-3 rounded-lg transition-colors"
                  >
                    Quick Grab
                  </button>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};
