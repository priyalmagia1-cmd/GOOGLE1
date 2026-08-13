import React, { useState, useEffect } from 'react';
import { Search, ShoppingBag, Heart, Menu, X, Sparkles, Activity } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ga4 } from '../services/ga4';

export const Header: React.FC = () => {
  const {
    currentPath,
    navigate,
    cartCount,
    wishlist,
    setIsCartOpen,
    setIsSearchOpen,
    isGA4Open,
    setIsGA4Open,
  } = useStore();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAnnouncementClick = () => {
    ga4.track('campaign_cta_click', {
      cta_location: 'announcement_bar',
      cta_text: 'EXPLORE THE DROP',
      utm_campaign: 'google_gear_drop',
    });
    navigate('/new-drops');
  };

  const navLinks = [
    { label: 'New Drops', path: '/new-drops', highlight: true },
    { label: 'Apparel', path: '/category/apparel' },
    { label: 'Accessories', path: '/category/accessories' },
    { label: 'Bags', path: '/category/bags' },
    { label: 'Drinkware', path: '/category/drinkware' },
    { label: 'Gifts', path: '/category/gifts' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white transition-shadow duration-200">
      {/* 3. ANNOUNCEMENT BAR */}
      <div 
        onClick={handleAnnouncementClick}
        className="w-full bg-[#202124] text-white py-2.5 px-4 text-center text-xs md:text-sm font-medium tracking-wide flex items-center justify-center gap-2 cursor-pointer hover:bg-black transition-colors group"
      >
        <span className="inline-block animate-pulse">🚀</span>
        <span>THE LATEST GOOGLE GEAR HAS LANDED — </span>
        <span className="underline decoration-1 underline-offset-4 font-semibold text-[#FBBC05] group-hover:text-white transition-colors">
          EXPLORE THE DROP →
        </span>
      </div>

      {/* Main Sticky Header */}
      <div className={`w-full border-b border-gray-100 transition-all duration-200 ${isScrolled ? 'shadow-sm py-3' : 'py-4.5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* LEFT: Google Merchandise Store Logo */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2.5 text-left group focus:outline-none"
            >
              {/* Google 4-color dot icon */}
              <div className="flex items-center gap-1 bg-gray-50 p-2 rounded-xl group-hover:bg-gray-100 transition-colors">
                <span className="w-2.5 h-2.5 rounded-full bg-[#4285F4]"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#EA4335]"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#FBBC05]"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#34A853]"></span>
              </div>
              <div>
                <span className="font-bold text-lg md:text-xl tracking-tight text-[#202124] block leading-tight">
                  Google <span className="font-semibold text-gray-600">Merchandise Store</span>
                </span>
                <span className="text-[10px] font-semibold text-[#1A73E8] tracking-widest uppercase block">
                  Gear Drop 2026
                </span>
              </div>
            </button>
          </div>

          {/* CENTER: Navigation Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = currentPath === link.path;
              return (
                <button
                  key={link.path}
                  onClick={() => {
                    if (link.highlight) {
                      ga4.track('new_drop_click', { source: 'header_nav' });
                    }
                    navigate(link.path);
                  }}
                  className={`text-sm font-medium transition-all relative py-1 ${
                    isActive
                      ? 'text-[#1A73E8] font-semibold'
                      : 'text-gray-700 hover:text-[#1A73E8]'
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    {link.highlight && <Sparkles className="w-3.5 h-3.5 text-[#FBBC05] fill-[#FBBC05]" />}
                    {link.label}
                  </span>
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#1A73E8] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* RIGHT: Actions */}
          <div className="flex items-center gap-3 md:gap-4">
            {/* Search Icon */}
            <button
              onClick={() => {
                setIsSearchOpen(true);
                ga4.track('search', { trigger: 'header_icon' });
              }}
              className="p-2 text-gray-700 hover:text-[#1A73E8] hover:bg-gray-100 rounded-full transition-colors relative"
              aria-label="Search Google Gear"
              title="Search Google Gear"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Wishlist Icon */}
            <button
              onClick={() => navigate('/wishlist')}
              className="p-2 text-gray-700 hover:text-[#EA4335] hover:bg-gray-100 rounded-full transition-colors relative"
              aria-label="Wishlist"
              title="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-[#EA4335] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart Icon */}
            <button
              onClick={() => {
                setIsCartOpen(true);
                ga4.track('view_cart', { trigger: 'header_icon', cart_count: cartCount });
              }}
              className="p-2 text-gray-700 hover:text-[#1A73E8] hover:bg-gray-100 rounded-full transition-colors relative"
              aria-label="Cart"
              title="View Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-[#1A73E8] text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-scaleIn">
                  {cartCount}
                </span>
              )}
            </button>



            {/* Mobile Menu Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE NAV DRAWER */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-gray-200 px-4 pt-3 pb-6 space-y-2 animate-fadeIn">
          {navLinks.map((link) => (
            <button
              key={link.path}
              onClick={() => {
                setMobileMenuOpen(false);
                navigate(link.path);
              }}
              className={`w-full text-left py-2.5 px-3 rounded-lg text-base font-medium flex items-center justify-between ${
                currentPath === link.path
                  ? 'bg-blue-50 text-[#1A73E8] font-semibold'
                  : 'text-gray-800 hover:bg-gray-50'
              }`}
            >
              <span className="flex items-center gap-2">
                {link.highlight && <Sparkles className="w-4 h-4 text-[#FBBC05] fill-[#FBBC05]" />}
                {link.label}
              </span>
              <span className="text-gray-400">→</span>
            </button>
          ))}
          
          <div className="pt-4 border-t border-gray-100 flex items-center justify-around text-xs font-medium text-gray-600">
            <button 
              onClick={() => { setMobileMenuOpen(false); navigate('/wishlist'); }} 
              className="flex items-center gap-1.5 p-2 bg-gray-50 rounded-lg w-full justify-center mr-2"
            >
              <Heart className="w-4 h-4 text-red-500" /> Wishlist ({wishlist.length})
            </button>
            <button 
              onClick={() => { setMobileMenuOpen(false); navigate('/cart'); }} 
              className="flex items-center gap-1.5 p-2 bg-blue-50 text-[#1A73E8] rounded-lg w-full justify-center"
            >
              <ShoppingBag className="w-4 h-4" /> View Cart ({cartCount})
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
