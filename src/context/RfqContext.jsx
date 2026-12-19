import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { PRODUCTS } from '../data/catalogue';

const RfqContext = createContext(null);

export function computeCartItemKey(productId, variantKey = 'default') {
  return `${productId}::${variantKey || 'default'}`;
}

function migrateSavedItems(rawList) {
  if (!Array.isArray(rawList)) return [];
  return rawList.map((item) => {
    const variantKey = item.variantKey || 'default';
    return {
      ...item,
      variantKey,
      cartItemKey: item.cartItemKey || computeCartItemKey(item.productId, variantKey),
      specNote: item.specNote || '',
    };
  });
}

export function RfqProvider({ children }) {
  const [rfqItems, setRfqItems] = useState(() => {
    try {
      const saved = localStorage.getItem('sindhu_rfq_v2');
      if (saved) {
        return migrateSavedItems(JSON.parse(saved));
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [addPulseKey, setAddPulseKey] = useState(0);
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem('sindhu_rfq_v2', JSON.stringify(rfqItems));
    } catch {
      // ignore storage errors
    }
  }, [rfqItems]);

  const triggerAddedFeedback = (variantLabel = '') => {
    setAddPulseKey((k) => k + 1);
    setToastMessage(
      variantLabel ? `Added to cart (${variantLabel})` : 'Product added successfully'
    );
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('');
    }, 2600);
  };

  /**
   * Add product + specific variant combination to cart.
   * Distinct variant combinations for the same productId are stored as separate cart line items.
   */
  const addRfqItem = (productId, quantity = 1, variantInfo = null) => {
    const qtyToAdd = Math.max(1, Number(quantity) || 1);
    const variantKey = variantInfo?.variantKey || 'default';
    const cartItemKey = computeCartItemKey(productId, variantKey);
    const selectedVariants = variantInfo?.selectedVariants || null;
    const variantSummary = variantInfo?.variantSummary || '';
    const selectedModelNumber = variantInfo?.selectedModelNumber || '';
    const selectedImage = variantInfo?.selectedImage || '';

    setRfqItems((prev) => {
      const existing = prev.find((item) => item.cartItemKey === cartItemKey);
      if (existing) {
        return prev.map((item) =>
          item.cartItemKey === cartItemKey
            ? {
                ...item,
                quantity: item.quantity + qtyToAdd,
                selectedImage: selectedImage || item.selectedImage,
                selectedModelNumber: selectedModelNumber || item.selectedModelNumber,
              }
            : item
        );
      }
      return [
        ...prev,
        {
          cartItemKey,
          productId,
          variantKey,
          selectedVariants,
          variantSummary,
          selectedModelNumber,
          selectedImage,
          quantity: qtyToAdd,
          specNote: '',
        },
      ];
    });
    triggerAddedFeedback(variantSummary);
  };

  const matchesKey = (item, itemKeyOrProductId) =>
    item.cartItemKey === itemKeyOrProductId || item.productId === itemKeyOrProductId;

  const updateRfqQuantity = (itemKeyOrProductId, quantity) => {
    const qty = Math.max(1, Number(quantity) || 1);
    setRfqItems((prev) =>
      prev.map((item) =>
        matchesKey(item, itemKeyOrProductId) ? { ...item, quantity: qty } : item
      )
    );
  };

  const updateRfqSpecNote = (itemKeyOrProductId, specNote) => {
    setRfqItems((prev) =>
      prev.map((item) =>
        matchesKey(item, itemKeyOrProductId) ? { ...item, specNote } : item
      )
    );
  };

  const removeRfqItem = (itemKeyOrProductId) => {
    setRfqItems((prev) =>
      prev.filter((item) => item.cartItemKey !== itemKeyOrProductId && item.productId !== itemKeyOrProductId)
    );
  };

  const clearRfq = () => setRfqItems([]);

  const openDrawer = () => setIsDrawerOpen(true);
  const closeDrawer = () => setIsDrawerOpen(false);

  const enrichedItems = rfqItems
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      if (!product) return null;
      return {
        ...item,
        product: {
          ...product,
          image: item.selectedImage || product.image,
          modelNumber: item.selectedModelNumber || product.modelNumber,
        },
      };
    })
    .filter(Boolean);

  const totalUnits = enrichedItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <RfqContext.Provider
      value={{
        rfqItems: enrichedItems,
        totalUnits,
        isDrawerOpen,
        addPulseKey,
        toastMessage,
        openDrawer,
        closeDrawer,
        addRfqItem,
        updateRfqQuantity,
        updateRfqSpecNote,
        removeRfqItem,
        clearRfq,
      }}
    >
      {children}
    </RfqContext.Provider>
  );
}

export function useRfq() {
  return useContext(RfqContext);
}
