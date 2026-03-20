'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Check immediately in case page is already scrolled
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.9 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-4 right-4 sm:bottom-8 sm:right-6 z-50"
          aria-label="Open contact page"
        >
          <motion.div whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.95 }}>
            <Link
              href="/contact"
              className="flex items-center gap-2 px-4 py-3 sm:gap-2.5 sm:px-5 sm:py-3.5 rounded-full font-semibold text-white text-sm shadow-lg shadow-orange-400/40"
              style={{
                background: 'linear-gradient(135deg, #F97316, #EA580C)',
              }}
            >
              <MessageCircle size={18} strokeWidth={2} />
              <span>{"Let's Talk"}</span>
            </Link>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
