import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, ArrowUp, MessageSquare } from 'lucide-react';

export const FloatingWidgets: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const primaryPhone = "7005227299";
  const whatsappUrl = `https://wa.me/91${primaryPhone}?text=Hello%20IT%20HUB,%20I'm%20interested%20in%20your%20services!`;
  const callUrl = `tel:+91${primaryPhone}`;

  return (
    <div className="fixed bottom-5 right-4 md:bottom-6 md:right-6 z-50 flex flex-col gap-3">
      {/* WhatsApp Button */}
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="w-12 h-12 bg-[#16a765] hover:bg-[#118653] rounded-2xl flex items-center justify-center text-white shadow-lg shadow-green-500/20 cursor-pointer border border-white/20"
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1 }}
      >
        <MessageSquare className="w-5 h-5" />
      </motion.a>

      {/* Call Now Button */}
      <motion.a
        href={callUrl}
        aria-label="Call IT HUB Support"
        className="w-12 h-12 bg-[#8c5734] hover:bg-[#704329] rounded-2xl flex items-center justify-center text-white shadow-lg cursor-pointer border border-white/20"
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.2 }}
      >
        <Phone className="w-5 h-5" />
      </motion.a>

      {/* Back to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            onClick={scrollToTop}
            aria-label="Scroll to Top"
            className="w-12 h-12 bg-white hover:bg-slate-50 rounded-2xl flex items-center justify-center text-slate-800 shadow-lg border border-slate-200 cursor-pointer"
            initial={{ opacity: 0, y: 20, scale: 0 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0 }}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.9 }}
            transition={{ duration: 0.2 }}
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};
