import React, { useEffect, useRef, useState } from 'react';
import { Truck, CheckCircle2, AlertTriangle, HelpCircle, Loader2 } from 'lucide-react';
import { checkDeliveryAvailability, checkKnownDeliveryLocation } from '../utils/deliveryChecker';

/**
 * Shared hook to check whether an entered address, town, or 6-digit pincode
 * is within 100 km of the Khammam showroom for Free Delivery.
 * Never displays anything when location query is empty.
 */
export function useDeliveryChecker(locationText = '') {
  const [checking, setChecking] = useState(false);
  const [result, setResult] = useState(() => {
    const trimmed = String(locationText || '').trim();
    return trimmed ? checkKnownDeliveryLocation(trimmed) : null;
  });
  const latestReqId = useRef(0);

  const runCheck = async (overrideText) => {
    const query = String(overrideText !== undefined ? overrideText : locationText).trim();
    if (!query) {
      latestReqId.current += 1;
      setChecking(false);
      setResult(null);
      return null;
    }

    const reqId = ++latestReqId.current;
    const instant = checkKnownDeliveryLocation(query);
    if (instant) {
      setChecking(false);
      setResult(instant);
      return instant;
    }

    setChecking(true);
    const res = await checkDeliveryAvailability(query);
    if (latestReqId.current === reqId) {
      setChecking(false);
      setResult(res);
    }
    return res;
  };

  useEffect(() => {
    const trimmed = String(locationText || '').trim();
    if (!trimmed) {
      latestReqId.current += 1;
      setChecking(false);
      setResult(null);
      return undefined;
    }

    const instant = checkKnownDeliveryLocation(trimmed);
    if (instant) {
      latestReqId.current += 1;
      setChecking(false);
      setResult(instant);
      return undefined;
    }

    if (trimmed.length < 3) {
      setChecking(false);
      setResult(null);
      return undefined;
    }

    const timer = setTimeout(() => {
      runCheck(trimmed);
    }, 550);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locationText]);

  return { checking, result, runCheck };
}

/**
 * Displays Free Delivery Available / Not Available status ONLY after user enters a location.
 */
export function DeliveryCheckResultBanner({ checking, result }) {
  if (!checking && !result) return null;

  if (checking) {
    return (
      <div className="cart-delivery-hint is-neutral" role="status">
        <Loader2 size={14} className="spin-icon" style={{ flexShrink: 0, marginTop: 2 }} />
        <span>Checking delivery distance from Khammam showroom...</span>
      </div>
    );
  }

  const Icon =
    result.tone === 'free'
      ? CheckCircle2
      : result.tone === 'paid'
      ? AlertTriangle
      : HelpCircle;

  return (
    <div className={`cart-delivery-hint is-${result.tone}`} role="status">
      <Icon size={14} style={{ flexShrink: 0, marginTop: 2 }} />
      <div>
        <div style={{ fontWeight: 800, display: 'flex', alignItems: 'center', gap: 5 }}>
          <Truck size={13} />
          <span>{result.headline}</span>
        </div>
        <div style={{ marginTop: 2 }}>{result.message}</div>
      </div>
    </div>
  );
}
