import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { PRODUCTS } from '../data/catalogue';

const RfqContext = createContext(null);

export function RfqProvider({ children }) {
  const [rfqItems, setRfqItems] = useState(() => {
    try {
      const saved = localStorage.getItem('sindhu_rfq_v2');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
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

  const triggerAddedFeedback = () => {
    setAddPulseKey((k) => k + 1);
    setToastMessage('Product added successfully');
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('');
    }, 2400);
  };

  const addRfqItem = (productId, quantity = 1) => {
    setRfqItems((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { productId, quantity, specNote: '' }];
    });
    triggerAddedFeedback();
  };

  const updateRfqQuantity = (productId, quantity) => {
    const qty = Math.max(1, Number(quantity) || 1);
    setRfqItems((prev) =>
      prev.map((item) =>
        item.productId === productId ? { ...item, quantity: qty } : item
      )
    );
  };

  const updateRfqSpecNote = (productId, specNote) => {
    setRfqItems((prev) =>
      prev.map((item) =>
        item.productId === productId ? { ...item, specNote } : item
      )
    );
  };

  const removeRfqItem = (productId) => {
    setRfqItems((prev) => prev.filter((item) => item.productId !== productId));
  };

  const clearRfq = () => setRfqItems([]);

  const openDrawer = () => setIsDrawerOpen(true);
  const closeDrawer = () => setIsDrawerOpen(false);

  const enrichedItems = rfqItems
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      return product ? { ...item, product } : null;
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
