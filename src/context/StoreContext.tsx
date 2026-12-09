import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { SHOWCASE_PRODUCTS } from '../data/catalogue.ts';
import type { EnquiryType, ShowcaseProduct } from '../types/jewellery.ts';

interface EnquiryPreset {
  enquiryType?: EnquiryType;
  productName?: string;
  productSlug?: string;
  productUrl?: string;
}

interface ToastState {
  id: number;
  message: string;
  tone: 'success' | 'info' | 'error';
}

interface StoreContextValue {
  wishlistIds: string[];
  wishlistProducts: ShowcaseProduct[];
  isWishlisted: (id: string) => boolean;
  toggleWishlist: (id: string) => void;
  clearWishlist: () => void;

  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;

  isWishlistOpen: boolean;
  openWishlist: () => void;
  closeWishlist: () => void;

  quickViewProduct: ShowcaseProduct | null;
  openQuickView: (product: ShowcaseProduct) => void;
  closeQuickView: () => void;

  enquiryModalPreset: EnquiryPreset | null;
  openEnquiryModal: (preset?: EnquiryPreset) => void;
  closeEnquiryModal: () => void;

  toast: ToastState | null;
  showToast: (message: string, tone?: 'success' | 'info' | 'error') => void;
  dismissToast: () => void;
}

const WISHLIST_STORAGE_KEY = 'jewelishq_wishlist_v1';

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed.filter((id): id is string => typeof id === 'string');
        }
      }
    } catch {
      // Ignore storage read issues
    }
    return [];
  });

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<ShowcaseProduct | null>(null);
  const [enquiryModalPreset, setEnquiryModalPreset] = useState<EnquiryPreset | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage write issues
    }
  }, [wishlistIds]);

  const showToast = useCallback((message: string, tone: 'success' | 'info' | 'error' = 'info') => {
    const id = Date.now();
    setToast({ id, message, tone });
  }, []);

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => {
      setToast((current) => (current?.id === toast.id ? null : current));
    }, 3600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  // Body scroll lock when overlays are open
  useEffect(() => {
    const anyModalOpen = isSearchOpen || isWishlistOpen || quickViewProduct !== null || enquiryModalPreset !== null;
    if (anyModalOpen) {
      const previous = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = previous;
      };
    }
    return undefined;
  }, [isSearchOpen, isWishlistOpen, quickViewProduct, enquiryModalPreset]);

  // Global Escape key closes active overlay
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (enquiryModalPreset) {
        setEnquiryModalPreset(null);
      } else if (quickViewProduct) {
        setQuickViewProduct(null);
      } else if (isWishlistOpen) {
        setIsWishlistOpen(false);
      } else if (isSearchOpen) {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [enquiryModalPreset, quickViewProduct, isWishlistOpen, isSearchOpen]);

  const isWishlisted = useCallback((id: string) => wishlistIds.includes(id), [wishlistIds]);

  const toggleWishlist = useCallback(
    (id: string) => {
      setWishlistIds((prev) => {
        const exists = prev.includes(id);
        const next = exists ? prev.filter((item) => item !== id) : [id, ...prev];
        showToast(exists ? 'Removed from your saved wishlist' : 'Saved to your wishlist', 'info');
        return next;
      });
    },
    [showToast]
  );

  const clearWishlist = useCallback(() => {
    setWishlistIds([]);
    showToast('Wishlist cleared', 'info');
  }, [showToast]);

  const wishlistProducts = SHOWCASE_PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  const value: StoreContextValue = {
    wishlistIds,
    wishlistProducts,
    isWishlisted,
    toggleWishlist,
    clearWishlist,
    isSearchOpen,
    openSearch: () => setIsSearchOpen(true),
    closeSearch: () => setIsSearchOpen(false),
    isWishlistOpen,
    openWishlist: () => setIsWishlistOpen(true),
    closeWishlist: () => setIsWishlistOpen(false),
    quickViewProduct,
    openQuickView: (product) => setQuickViewProduct(product),
    closeQuickView: () => setQuickViewProduct(null),
    enquiryModalPreset,
    openEnquiryModal: (preset = {}) => setEnquiryModalPreset(preset),
    closeEnquiryModal: () => setEnquiryModalPreset(null),
    toast,
    showToast,
    dismissToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
