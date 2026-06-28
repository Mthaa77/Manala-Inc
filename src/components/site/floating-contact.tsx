'use client';

import { useState, useEffect } from 'react';
import { MessageCircle, Mail } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

const CONTACT_INFO = {
  whatsapp: {
    number: '+27733761053',
    message: 'Hello Manala & Co, I would like to inquire about your services.',
  },
  email: 'info@manala-inc.co.za',
};

export function FloatingContact() {
  const [isVisible, setIsVisible] = useState(false);
  const [showTooltip, setShowTooltip] = useState<string | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    // Show after page load (desktop only, hidden via CSS)
    const timer = setTimeout(() => setIsVisible(true), 1500);
    return () => {
      clearTimeout(timer);
    };
  }, []);

  const handleWhatsApp = () => {
    const url = `https://wa.me/${CONTACT_INFO.whatsapp.number.replace(/\D/g, '')}?text=${encodeURIComponent(
      CONTACT_INFO.whatsapp.message
    )}`;
    window.open(url, '_blank');
  };

  const handleEmail = () => {
    window.location.href = `mailto:${CONTACT_INFO.email}`;
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: reduce ? 0.2 : 0.4, ease: 'easeOut' }}
          className="hidden md:flex fixed bottom-8 right-8 z-40 flex-col items-end gap-3"
          onMouseLeave={() => setShowTooltip(null)}
        >
          {/* WhatsApp Button */}
          <motion.div
            onMouseEnter={() => setShowTooltip('whatsapp')}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="relative"
          >
            <button
              onClick={handleWhatsApp}
              className="flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-brass to-copper shadow-lg hover:shadow-xl transition-shadow group relative overflow-hidden"
              aria-label="Contact via WhatsApp"
            >
              {/* Shimmer effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 transition-opacity" />
              <MessageCircle className="w-6 h-6 text-ivory relative z-10" />
            </button>

            {/* Tooltip */}
            <AnimatePresence>
              {showTooltip === 'whatsapp' && (
                <motion.div
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="absolute right-16 top-1/2 -translate-y-1/2 px-4 py-2 rounded-lg bg-charcoal text-ivory text-sm font-medium whitespace-nowrap shadow-lg border border-brass/20"
                >
                  WhatsApp
                  <div className="absolute left-full top-1/2 -translate-y-1/2 w-2 h-2 bg-charcoal border-r border-t border-brass/20" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Email Button */}
          <motion.div
            onMouseEnter={() => setShowTooltip('email')}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="relative"
          >
            <button
              onClick={handleEmail}
              className="flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-forest to-forest-light shadow-lg hover:shadow-xl transition-shadow group relative overflow-hidden"
              aria-label="Contact via Email"
            >
              {/* Shimmer effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 transition-opacity" />
              <Mail className="w-6 h-6 text-ivory relative z-10" />
            </button>

            {/* Tooltip */}
            <AnimatePresence>
              {showTooltip === 'email' && (
                <motion.div
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="absolute right-16 top-1/2 -translate-y-1/2 px-4 py-2 rounded-lg bg-charcoal text-ivory text-sm font-medium whitespace-nowrap shadow-lg border border-brass/20"
                >
                  Email
                  <div className="absolute left-full top-1/2 -translate-y-1/2 w-2 h-2 bg-charcoal border-r border-t border-brass/20" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
