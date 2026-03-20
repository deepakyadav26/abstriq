'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Cookie, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const STORAGE_KEY = 'abstriq_cookie_consent';

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Delay check to avoid hydration mismatch
    const timer = setTimeout(() => {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) {
        setVisible(true);
      }
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  const accept = () => {
    localStorage.setItem(STORAGE_KEY, 'accepted');
    setVisible(false);
  };

  const decline = () => {
    localStorage.setItem(STORAGE_KEY, 'declined');
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-0 left-0 right-0 z-[60] px-4 pb-4 sm:px-6 sm:pb-6"
          role="dialog"
          aria-label="Cookie consent"
          aria-modal="true"
        >
          <div className="glass-card-dark max-w-2xl mx-auto px-5 py-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            {/* Icon */}
            <div className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center bg-orange-500/20">
              <Cookie size={20} className="text-orange-400" />
            </div>

            {/* Text */}
            <p className="text-sm text-gray-300 flex-1 leading-relaxed">
              We use cookies to improve your experience and analyse site traffic.
              Read our{' '}
              <Link
                href="/privacy-policy"
                className="text-orange-400 underline underline-offset-2 hover:text-orange-300 transition-colors"
              >
                privacy policy
              </Link>{' '}
              to learn more.
            </p>

            {/* Actions */}
            <div className="flex items-center gap-3 flex-shrink-0 w-full sm:w-auto">
              <button
                onClick={accept}
                className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:shadow-lg hover:shadow-orange-500/30 active:scale-95"
                style={{ background: 'linear-gradient(135deg, #F97316, #EA580C)' }}
              >
                Accept All
              </button>
              <button
                onClick={decline}
                className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl text-sm font-semibold text-gray-400 border border-white/10 hover:border-white/20 hover:text-gray-300 transition-all active:scale-95"
              >
                Decline
              </button>
              <button
                onClick={decline}
                aria-label="Dismiss"
                className="hidden sm:flex w-8 h-8 items-center justify-center rounded-lg text-gray-500 hover:text-gray-300 hover:bg-white/10 transition-all"
              >
                <X size={16} />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
