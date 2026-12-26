import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import {
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
  PROMO_CODES,
} from '../data/storeData.js';

const StoreContext = createContext(null);

const STORAGE_KEYS = {
  cart: 'velvetique_cart_v1',
  wishlist: 'velvetique_wishlist_v1',
  promo: 'velvetique_promo_v1',
  user: 'velvetique_user_v1',
  orders: 'velvetique_orders_v1',
  newsletter: 'velvetique_newsletter_v1',
};

function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => readStorage(STORAGE_KEYS.cart, []));
  const [wishlist, setWishlist] = useState(() => readStorage(STORAGE_KEYS.wishlist, []));
  const [appliedPromo, setAppliedPromo] = useState(() => readStorage(STORAGE_KEYS.promo, null));
  const [user, setUser] = useState(() => readStorage(STORAGE_KEYS.user, null));
  const [orders, setOrders] = useState(() => readStorage(STORAGE_KEYS.orders, []));
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // Ignore storage quota issues
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota issues
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.promo, JSON.stringify(appliedPromo));
    } catch {
      // Ignore storage quota issues
    }
  }, [appliedPromo]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
    } catch {
      // Ignore storage quota issues
    }
  }, [user]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // Ignore storage quota issues
    }
  }, [orders]);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ id: Date.now(), message, type });
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const addToCart = useCallback(
    (product, quantity = 1, variant = null) => {
      const selectedVariant = variant || (product.variants && product.variants[0]) || 'Standard';
      const lineId = `${product.id}__${selectedVariant}`;

      setCart((prev) => {
        const existing = prev.find((item) => item.lineId === lineId);
        if (existing) {
          return prev.map((item) =>
            item.lineId === lineId ? { ...item, quantity: item.quantity + quantity } : item
          );
        }
        return [
          ...prev,
          {
            lineId,
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            imagePosition: product.imagePosition,
            categoryLabel: product.categoryLabel,
            variant: selectedVariant,
            quantity,
          },
        ];
      });
      showToast(`Added ${product.name} to your bag`);
    },
    [showToast]
  );

  const updateCartQuantity = useCallback((lineId, newQuantity) => {
    if (newQuantity <= 0) {
      setCart((prev) => prev.filter((item) => item.lineId !== lineId));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.lineId === lineId ? { ...item, quantity: newQuantity } : item))
    );
  }, []);

  const removeFromCart = useCallback(
    (lineId) => {
      setCart((prev) => {
        const target = prev.find((i) => i.lineId === lineId);
        if (target) showToast(`Removed ${target.name} from bag`, 'info');
        return prev.filter((item) => item.lineId !== lineId);
      });
    },
    [showToast]
  );

  const clearCart = useCallback(() => {
    setCart([]);
    setAppliedPromo(null);
  }, []);

  const toggleWishlist = useCallback(
    (product) => {
      setWishlist((prev) => {
        const exists = prev.includes(product.id);
        if (exists) {
          showToast(`Removed ${product.name} from wishlist`, 'info');
          return prev.filter((id) => id !== product.id);
        }
        showToast(`Saved ${product.name} to wishlist`);
        return [...prev, product.id];
      });
    },
    [showToast]
  );

  const isInWishlist = useCallback((productId) => wishlist.includes(productId), [wishlist]);

  const applyPromoCode = useCallback(
    (codeInput) => {
      const normalized = codeInput.trim().toUpperCase();
      const promo = PROMO_CODES[normalized];
      if (!promo) {
        return { ok: false, message: 'Invalid code. Try GLOW15 for 15% off.' };
      }
      setAppliedPromo({ code: normalized, ...promo });
      showToast(`Promo code ${normalized} applied`);
      return { ok: true, message: `${normalized} applied — ${promo.label}.` };
    },
    [showToast]
  );

  const removePromoCode = useCallback(() => {
    setAppliedPromo(null);
    showToast('Promo code removed', 'info');
  }, [showToast]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const discount = useMemo(() => {
    if (!appliedPromo || subtotal <= 0) return 0;
    return Math.round(subtotal * appliedPromo.discountRate);
  }, [appliedPromo, subtotal]);

  const shippingFee = useMemo(() => {
    if (subtotal === 0) return 0;
    const afterDiscount = subtotal - discount;
    return afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  }, [subtotal, discount]);

  const total = useMemo(
    () => Math.max(0, subtotal - discount + shippingFee),
    [subtotal, discount, shippingFee]
  );

  const freeShippingRemaining = useMemo(() => {
    const afterDiscount = subtotal - discount;
    return Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount);
  }, [subtotal, discount]);

  const loginUser = useCallback(
    (profile) => {
      setUser(profile);
      showToast(`Welcome back, ${profile.name}`);
    },
    [showToast]
  );

  const logoutUser = useCallback(() => {
    setUser(null);
    showToast('Signed out of your account', 'info');
  }, [showToast]);

  const placeOrder = useCallback(
    (shippingDetails) => {
      const orderNumber = `VB-${String(1042 + orders.length)}`;
      const newOrder = {
        id: orderNumber,
        date: new Date().toLocaleDateString('en-US', {
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        }),
        status: 'Confirmed — Preparing Shipment',
        items: cart,
        subtotal,
        discount,
        shippingFee,
        total,
        promoCode: appliedPromo?.code || null,
        shipping: shippingDetails,
      };
      setOrders((prev) => [newOrder, ...prev]);
      setCart([]);
      setAppliedPromo(null);
      showToast(`Order ${orderNumber} confirmed`);
      return newOrder;
    },
    [orders.length, cart, subtotal, discount, shippingFee, total, appliedPromo, showToast]
  );

  const subscribeNewsletter = useCallback(
    (email) => {
      const clean = email.trim().toLowerCase();
      if (!clean || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
        return { ok: false, message: 'Please enter a valid email address.' };
      }
      const existing = readStorage(STORAGE_KEYS.newsletter, []);
      if (!existing.includes(clean)) {
        try {
          window.localStorage.setItem(
            STORAGE_KEYS.newsletter,
            JSON.stringify([...existing, clean])
          );
        } catch {
          // Ignore storage error
        }
      }
      showToast('Welcome to Velvetique Beauty updates');
      return {
        ok: true,
        message: 'Thank you for subscribing. Enjoy 15% off with code GLOW15.',
      };
    },
    [showToast]
  );

  const value = useMemo(
    () => ({
      cart,
      wishlist,
      appliedPromo,
      user,
      orders,
      cartCount,
      subtotal,
      discount,
      shippingFee,
      total,
      freeShippingRemaining,
      isCartOpen,
      setIsCartOpen,
      isSearchOpen,
      setIsSearchOpen,
      toast,
      setToast,
      showToast,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isInWishlist,
      applyPromoCode,
      removePromoCode,
      loginUser,
      logoutUser,
      placeOrder,
      subscribeNewsletter,
    }),
    [
      cart,
      wishlist,
      appliedPromo,
      user,
      orders,
      cartCount,
      subtotal,
      discount,
      shippingFee,
      total,
      freeShippingRemaining,
      isCartOpen,
      isSearchOpen,
      toast,
      showToast,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isInWishlist,
      applyPromoCode,
      removePromoCode,
      loginUser,
      logoutUser,
      placeOrder,
      subscribeNewsletter,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
