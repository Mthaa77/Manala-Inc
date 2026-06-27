'use client';

import { useState, useEffect } from 'react';
import { MessageCircle, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotion } from 'framer-motion';

const CONTACT_INFO = {
  whatsapp: {
    number: '+27123456789', // Replace with actual number
    message: 'Hello Manala & Co, I would like to inquire about your services.',
  },
  email: 'hello@manalaandco.co.za',
};

export function FloatingContact() {
  const [isVisible, setIsVisible] = useState(false);
  const [showTooltip, setShowTooltip] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    // Check if mobile and show after page load
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const timer = setTimeout(() => setIsVisible(true), 1500);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', checkMobile);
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
          className={`fixed z-40 flex items-end gap-3 ${
            isMobile
              ? 'bottom-20 left-1/2 -translate-x-1/2 md:bottom-8 md:right-8 md:left-auto md:translate-x-0 flex-row md:flex-col'
              : 'bottom-8 right-8 flex-col'
          }`}
          onMouseLeave={() => setShowTooltip(null)}
        >
          {/* WhatsApp Button */}
          <motion.div
            onMouseEnter={() => !isMobile && setShowTooltip('whatsapp')}
            onTouchStart={() => isMobile && setShowTooltip(null)}
            whileHover={isMobile ? {} : { scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="relative"
          >
            <button
              onClick={handleWhatsApp}
              className={`flex items-center justify-center rounded-full bg-gradient-to-br from-brass to-copper shadow-lg hover:shadow-xl transition-shadow group relative overflow-hidden ${
                isMobile
                  ? 'w-12 h-12 md:w-14 md:h-14'
                  : 'w-14 h-14'
              }`}
              aria-label="Contact via WhatsApp"
            >
              {/* Shimmer effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 transition-opacity" />
              <MessageCircle className={`text-ivory relative z-10 ${isMobile ? 'w-5 h-5' : 'w-6 h-6'}`} />
            </button>

            {/* Tooltip — Desktop only */}
            <AnimatePresence>
              {!isMobile && showTooltip === 'whatsapp' && (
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
            onMouseEnter={() => !isMobile && setShowTooltip('email')}
            onTouchStart={() => isMobile && setShowTooltip(null)}
            whileHover={isMobile ? {} : { scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="relative"
          >
            <button
              onClick={handleEmail}
              className={`flex items-center justify-center rounded-full bg-gradient-to-br from-forest to-forest-light shadow-lg hover:shadow-xl transition-shadow group relative overflow-hidden ${
                isMobile
                  ? 'w-12 h-12 md:w-14 md:h-14'
                  : 'w-14 h-14'
              }`}
              aria-label="Contact via Email"
            >
              {/* Shimmer effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 transition-opacity" />
              <Mail className={`text-ivory relative z-10 ${isMobile ? 'w-5 h-5' : 'w-6 h-6'}`} />
            </button>

            {/* Tooltip — Desktop only */}
            <AnimatePresence>
              {!isMobile && showTooltip === 'email' && (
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
