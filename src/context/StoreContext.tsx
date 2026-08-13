import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, CartItem, GA4Event } from '../types';
import { PRODUCTS } from '../data/products';
import { ga4 } from '../services/ga4';

interface ToastState {
  id: string;
  message: string;
  type?: 'success' | 'info';
}

interface StoreContextType {
  // Navigation
  currentPath: string;
  navigate: (path: string) => void;
  
  // Cart
  cart: CartItem[];
  addToCart: (product: Product, size?: string, color?: string, quantity?: number) => void;
  removeFromCart: (productId: string, size?: string, color?: string) => void;
  updateCartQuantity: (productId: string, size: string | undefined, color: string | undefined, newQty: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  cartTotal: number;
  cartCount: number;
  freeShippingThreshold: number;
  
  // Wishlist
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  
  // Modals & Overlays
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
  
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  
  isDropAlertOpen: boolean;
  setIsDropAlertOpen: (open: boolean) => void;
  
  isGA4Open: boolean;
  setIsGA4Open: (open: boolean) => void;
  
  // Toast
  toast: ToastState | null;
  showToast: (message: string, type?: 'success' | 'info') => void;
  
  // Vibe Filter state
  activeVibe: string | null;
  setActiveVibe: (vibe: string | null) => void;

  // Compare Products state
  compareList: string[];
  toggleCompare: (productId: string) => void;
  isInCompare: (productId: string) => boolean;
  removeFromCompare: (productId: string) => void;
  clearCompare: () => void;
  isCompareModalOpen: boolean;
  setIsCompareModalOpen: (open: boolean) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentPath, setCurrentPath] = useState<string>('/');
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('google_gear_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  
  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('google_gear_wishlist');
      return saved ? JSON.parse(saved) : ['google-drop-hoodie-2026'];
    } catch {
      return ['google-drop-hoodie-2026'];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDropAlertOpen, setIsDropAlertOpen] = useState(false);
  const [isGA4Open, setIsGA4Open] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [activeVibe, setActiveVibe] = useState<string | null>(null);

  // Compare state
  const [compareList, setCompareList] = useState<string[]>([]);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);

  const freeShippingThreshold = 75;

  // Sync to local storage
  useEffect(() => {
    try {
      localStorage.setItem('google_gear_cart', JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('google_gear_wishlist', JSON.stringify(wishlist));
    } catch (e) {
      console.error(e);
    }
  }, [wishlist]);

  // Sync URL hash or router simulation
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname || '/';
      setCurrentPath(path);
      ga4.track('page_view', { page_path: path, page_title: getPageTitle(path) });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path: string) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Track GA4 page_view
    ga4.track('page_view', {
      page_path: path,
      page_title: getPageTitle(path),
    });
  };

  const getPageTitle = (path: string): string => {
    if (path === '/') return 'Home - Google Gear Drop';
    if (path === '/new-drops') return 'New Drops - Google Gear Drop';
    if (path === '/shop') return 'Shop All - Google Gear Drop';
    if (path.startsWith('/category/')) return `${path.replace('/category/', '').toUpperCase()} - Google Gear Drop`;
    if (path.startsWith('/product/')) return 'Product Detail - Google Gear Drop';
    if (path === '/cart') return 'Shopping Cart - Google Gear Drop';
    if (path === '/checkout') return 'Checkout - Google Gear Drop';
    if (path === '/wishlist') return 'Wishlist - Google Gear Drop';
    return 'Google Gear Drop';
  };

  const showToast = (message: string, type: 'success' | 'info' = 'success') => {
    setToast({ id: Math.random().toString(), message, type });
    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  const addToCart = (product: Product, size?: string, color?: string, quantity = 1) => {
    const selColor = color || (product.colors && product.colors[0]?.name) || 'Default';
    const selSize = size || (product.sizes && product.sizes[0]) || 'Standard';

    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedColor === selColor &&
          item.selectedSize === selSize
      );

      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [...prevCart, { product, selectedColor: selColor, selectedSize: selSize, quantity }];
      }
    });

    // GA4 Track add_to_cart
    ga4.track('add_to_cart', {
      currency: 'USD',
      value: product.price * quantity,
      items: [
        {
          item_id: product.sku,
          item_name: product.name,
          item_category: product.category,
          price: product.price,
          quantity: quantity,
          item_variant: `${selColor} / ${selSize}`,
        },
      ],
    });

    showToast(`Added ${product.name} to cart`);
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string, size?: string, color?: string) => {
    const itemToRemove = cart.find(
      (item) => item.product.id === productId && item.selectedColor === color && item.selectedSize === size
    );

    if (itemToRemove) {
      ga4.track('remove_from_cart', {
        currency: 'USD',
        value: itemToRemove.product.price * itemToRemove.quantity,
        items: [
          {
            item_id: itemToRemove.product.sku,
            item_name: itemToRemove.product.name,
            price: itemToRemove.product.price,
            quantity: itemToRemove.quantity,
          },
        ],
      });
    }

    setCart((prevCart) =>
      prevCart.filter(
        (item) => !(item.product.id === productId && item.selectedColor === color && item.selectedSize === size)
      )
    );
    showToast('Item removed from cart', 'info');
  };

  const updateCartQuantity = (productId: string, size: string | undefined, color: string | undefined, newQty: number) => {
    if (newQty <= 0) {
      removeFromCart(productId, size, color);
      return;
    }

    setCart((prevCart) =>
      prevCart.map((item) => {
        if (item.product.id === productId && item.selectedColor === color && item.selectedSize === size) {
          return { ...item, quantity: newQty };
        }
        return item;
      })
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    const exists = wishlist.includes(productId);

    if (exists) {
      setWishlist((prev) => prev.filter((id) => id !== productId));
      showToast('Removed from wishlist', 'info');
      ga4.track('wishlist_interaction', {
        action: 'remove',
        item_id: productId,
        item_name: product?.name,
      });
    } else {
      setWishlist((prev) => [...prev, productId]);
      showToast('Saved to wishlist');
      ga4.track('wishlist_interaction', {
        action: 'add',
        item_id: productId,
        item_name: product?.name,
      });
    }
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  const toggleCompare = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (compareList.includes(productId)) {
      setCompareList((prev) => prev.filter((id) => id !== productId));
      showToast('Removed from compare', 'info');
    } else {
      if (compareList.length >= 3) {
        showToast('You can compare up to 3 products at a time', 'info');
        return;
      }
      setCompareList((prev) => [...prev, productId]);
      showToast(`Added ${product?.name || 'product'} to compare`);
      ga4.track('select_item', { trigger: 'add_to_compare', item_id: productId });
    }
  };

  const isInCompare = (productId: string) => compareList.includes(productId);

  const removeFromCompare = (productId: string) => {
    setCompareList((prev) => prev.filter((id) => id !== productId));
  };

  const clearCompare = () => {
    setCompareList([]);
  };

  const cartTotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        currentPath,
        navigate,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        cartTotal,
        cartCount,
        freeShippingThreshold,
        wishlist,
        toggleWishlist,
        isInWishlist,
        quickViewProduct,
        setQuickViewProduct,
        isSearchOpen,
        setIsSearchOpen,
        searchQuery,
        setSearchQuery,
        isDropAlertOpen,
        setIsDropAlertOpen,
        isGA4Open,
        setIsGA4Open,
        toast,
        showToast,
        activeVibe,
        setActiveVibe,
        compareList,
        toggleCompare,
        isInCompare,
        removeFromCompare,
        clearCompare,
        isCompareModalOpen,
        setIsCompareModalOpen,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
