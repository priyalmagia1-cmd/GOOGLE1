import React from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { CategoryPage } from './pages/CategoryPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { WishlistPage } from './pages/WishlistPage';

import { QuickViewModal } from './components/QuickViewModal';
import { CartDrawer } from './components/CartDrawer';
import { SearchOverlay } from './components/SearchOverlay';
import { DropAlertModal } from './components/DropAlertModal';
import { GA4Inspector } from './components/GA4Inspector';
import { Toast } from './components/Toast';
import { CompareBar } from './components/CompareBar';
import { CompareModal } from './components/CompareModal';

const RouterContent: React.FC = () => {
  const { currentPath } = useStore();

  const renderRoute = () => {
    if (currentPath === '/') return <HomePage />;
    if (currentPath === '/shop') return <ShopPage />;
    if (currentPath === '/new-drops') return <CategoryPage isNewDropsOnly />;
    if (currentPath.startsWith('/category/')) return <CategoryPage />;
    if (currentPath.startsWith('/product/')) return <ProductDetailPage />;
    if (currentPath === '/cart') return <CartPage />;
    if (currentPath === '/checkout') return <CheckoutPage />;
    if (currentPath === '/wishlist') return <WishlistPage />;
    return <HomePage />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#202124] antialiased selection:bg-[#4285F4] selection:text-white">
      <Header />
      <main className="flex-1">{renderRoute()}</main>
      <Footer />

      {/* Global Modals & Drawers */}
      <QuickViewModal />
      <CartDrawer />
      <SearchOverlay />
      <DropAlertModal />
      <GA4Inspector />
      <CompareBar />
      <CompareModal />
      <Toast />
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <RouterContent />
    </StoreProvider>
  );
}
