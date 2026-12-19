import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingCart, CheckCircle2, ArrowRight } from 'lucide-react';
import { useRfq } from '../context/RfqContext';

export function EnquiryCartWidget() {
  const {
    rfqItems,
    totalUnits,
    addPulseKey,
    toastMessage,
  } = useRfq();

  const [isClicking, setIsClicking] = useState(false);
  const [rippleKey, setRippleKey] = useState(0);
  const [isBouncing, setIsBouncing] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isOnCartPage = pathname === '/cart' || pathname === '/rfq';

  useEffect(() => {
    if (addPulseKey === 0) return undefined;
    setIsBouncing(true);
    const t = setTimeout(() => setIsBouncing(false), 550);
    return () => clearTimeout(t);
  }, [addPulseKey]);

  const handleCartClick = () => {
    setIsClicking(true);
    setRippleKey((k) => k + 1);
    setTimeout(() => setIsClicking(false), 300);
    navigate('/cart');
  };

  return (
    <>
      {/* Minimal Add-to-Cart Toast Notification with quick link to /cart */}
      {toastMessage && (
        <div className="enquiry-toast" role="status" aria-live="polite">
          <CheckCircle2 size={16} color="#16A34A" />
          <span>{toastMessage}</span>
          {!isOnCartPage && (
            <Link to="/cart" className="enquiry-toast-link">
              <span>View Cart</span>
              <ArrowRight size={13} />
            </Link>
          )}
        </div>
      )}

      {/* Rounded-Square Enquiry Cart Button opening dedicated /cart page */}
      {rfqItems.length > 0 && !isOnCartPage && (
        <button
          type="button"
          onClick={handleCartClick}
          className={`enquiry-cart-btn ${isClicking ? 'is-clicking' : ''} ${
            isBouncing ? 'is-bouncing' : ''
          }`}
          aria-label={`Open enquiry cart page with ${totalUnits} items`}
        >
          {rippleKey > 0 && <span key={rippleKey} className="enquiry-cart-ripple" />}
          <ShoppingCart size={24} strokeWidth={2.1} color="#123D79" />
          <span
            key={`badge-${addPulseKey}`}
            className={`enquiry-cart-badge ${isBouncing ? 'is-popping' : ''}`}
          >
            {totalUnits}
          </span>
        </button>
      )}
    </>
  );
}
