import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { SAMPLE_ADDRESSES } from '../data/products';

const CART_STORAGE_KEY = 'taazamati_cart_v1';
const FREE_DELIVERY_THRESHOLD = 499;
const DELIVERY_FEE = 30;

const CartContext = createContext(null);

function loadInitialCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function makeCartKey(productId, unit) {
  return `${productId}__${unit}`;
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadInitialCart);
  const [toastMessage, setToastMessage] = useState('');
  const [cartPopTick, setCartPopTick] = useState(0);
  const [selectedAddress, setSelectedAddress] = useState(SAMPLE_ADDRESSES[0]);
  const [lastOrderSummary, setLastOrderSummary] = useState(null);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (message) => {
    setToastMessage(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('');
    }, 1800);
  };

  const triggerPop = () => {
    setCartPopTick((t) => t + 1);
  };

  const addItem = (product, packOverride = null, priceOverride = null) => {
    const unit = packOverride?.unit ?? product.unit;
    const price = priceOverride ?? packOverride?.price ?? product.price;
    const key = makeCartKey(product.id, unit);

    setItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          unit,
          price,
          image: product.image,
          tint: product.tint,
          qty: 1,
        },
      ];
    });

    triggerPop();
    showToast(`Added ${product.name}`);
  };

  const updateQty = (key, delta) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
    triggerPop();
  };

  const removeItem = (key) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
    triggerPop();
  };

  const clearCart = () => {
    setItems([]);
    triggerPop();
  };

  const getItemQty = (productId, unit) => {
    const key = makeCartKey(productId, unit);
    const found = items.find((item) => item.key === key);
    return found ? found.qty : 0;
  };

  const derived = useMemo(() => {
    const totalItems = items.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
    const deliveryFee =
      totalItems === 0 ? 0 : subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
    const amountForFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
    const grandTotal = subtotal + deliveryFee;

    return {
      totalItems,
      subtotal,
      deliveryFee,
      amountForFreeDelivery,
      grandTotal,
      freeDeliveryThreshold: FREE_DELIVERY_THRESHOLD,
    };
  }, [items]);

  const value = {
    items,
    ...derived,
    addItem,
    updateQty,
    removeItem,
    clearCart,
    getItemQty,
    toastMessage,
    cartPopTick,
    selectedAddress,
    setSelectedAddress,
    lastOrderSummary,
    setLastOrderSummary,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}
