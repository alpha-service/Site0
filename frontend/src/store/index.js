import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Pricing Mode Store (B2C incl VAT / B2B excl VAT)
export const usePricingModeStore = create(
  persist(
    (set) => ({
      mode: 'b2c', // 'b2c' = incl VAT, 'b2b' = excl VAT
      vatRate: 21, // Belgian VAT rate
      setMode: (mode) => set({ mode }),
      toggleMode: () => set((state) => ({ mode: state.mode === 'b2c' ? 'b2b' : 'b2c' })),
    }),
    {
      name: 'pricing-mode',
    }
  )
);

// Cart Store
export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      
      addItem: (product, quantity = 1, variant = null) => {
        const items = get().items;
        const existingIndex = items.findIndex(
          (item) => item.id === product.id && item.variant?.id === variant?.id
        );
        
        if (existingIndex > -1) {
          const newItems = [...items];
          newItems[existingIndex].quantity += quantity;
          set({ items: newItems });
        } else {
          set({
            items: [...items, { ...product, quantity, variant }],
          });
        }
      },
      
      removeItem: (id, variantId = null) => {
        set({
          items: get().items.filter(
            (item) => !(item.id === id && item.variant?.id === variantId)
          ),
        });
      },
      
      updateQuantity: (id, quantity, variantId = null) => {
        if (quantity < 1) {
          get().removeItem(id, variantId);
          return;
        }
        set({
          items: get().items.map((item) =>
            item.id === id && item.variant?.id === variantId
              ? { ...item, quantity }
              : item
          ),
        });
      },
      
      clearCart: () => set({ items: [] }),
      
      setIsOpen: (isOpen) => set({ isOpen }),
      
      getTotal: () => {
        const items = get().items;
        return items.reduce((total, item) => {
          const price = item.salePrice || item.price;
          return total + price * item.quantity;
        }, 0);
      },
      
      getItemCount: () => {
        return get().items.reduce((count, item) => count + item.quantity, 0);
      },
    }),
    {
      name: 'cart-storage',
    }
  )
);

// Wishlist Store
export const useWishlistStore = create(
  persist(
    (set, get) => ({
      items: [],
      
      addItem: (product) => {
        const items = get().items;
        if (!items.find((item) => item.id === product.id)) {
          set({ items: [...items, product] });
        }
      },
      
      removeItem: (id) => {
        set({ items: get().items.filter((item) => item.id !== id) });
      },
      
      toggleItem: (product) => {
        const items = get().items;
        const exists = items.find((item) => item.id === product.id);
        if (exists) {
          get().removeItem(product.id);
        } else {
          get().addItem(product);
        }
      },
      
      isInWishlist: (id) => {
        return get().items.some((item) => item.id === id);
      },
      
      clearWishlist: () => set({ items: [] }),
    }),
    {
      name: 'wishlist-storage',
    }
  )
);

// Compare Store (max 4 items)
export const useCompareStore = create(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      maxItems: 4,
      
      addItem: (product) => {
        const items = get().items;
        if (items.length >= get().maxItems) {
          return false; // Can't add more
        }
        if (!items.find((item) => item.id === product.id)) {
          set({ items: [...items, product] });
          return true;
        }
        return false;
      },
      
      removeItem: (id) => {
        set({ items: get().items.filter((item) => item.id !== id) });
      },
      
      toggleItem: (product) => {
        const items = get().items;
        const exists = items.find((item) => item.id === product.id);
        if (exists) {
          get().removeItem(product.id);
          return true;
        } else {
          return get().addItem(product);
        }
      },
      
      isInCompare: (id) => {
        return get().items.some((item) => item.id === id);
      },
      
      clearCompare: () => set({ items: [] }),
      
      setIsOpen: (isOpen) => set({ isOpen }),
      
      canAddMore: () => get().items.length < get().maxItems,
    }),
    {
      name: 'compare-storage',
    }
  )
);

// Language Store
export const useLanguageStore = create(
  persist(
    (set) => ({
      locale: 'nl', // 'nl' or 'fr'
      setLocale: (locale) => set({ locale }),
    }),
    {
      name: 'language-storage',
    }
  )
);

// Search Store
export const useSearchStore = create((set) => ({
  query: '',
  isOpen: false,
  results: [],
  isLoading: false,
  
  setQuery: (query) => set({ query }),
  setIsOpen: (isOpen) => set({ isOpen }),
  setResults: (results) => set({ results }),
  setIsLoading: (isLoading) => set({ isLoading }),
  clearSearch: () => set({ query: '', results: [], isOpen: false }),
}));

// Mobile Menu Store
export const useMobileMenuStore = create((set) => ({
  isOpen: false,
  activeCategory: null,
  
  setIsOpen: (isOpen) => set({ isOpen }),
  setActiveCategory: (category) => set({ activeCategory: category }),
  close: () => set({ isOpen: false, activeCategory: null }),
}));
