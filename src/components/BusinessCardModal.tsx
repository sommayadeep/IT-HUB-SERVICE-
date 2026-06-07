import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';

interface BusinessCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageSrc: string;
}

export const BusinessCardModal: React.FC<BusinessCardModalProps> = ({ isOpen, onClose, imageSrc }) => {
  const [scale, setScale] = React.useState(1);
  const [rotate, setRotate] = React.useState(0);

  const handleZoomIn = () => setScale(prev => Math.min(prev + 0.25, 3));
  const handleZoomOut = () => setScale(prev => Math.max(prev - 0.25, 0.75));
  const handleReset = () => {
    setScale(1);
    setRotate(0);
  };

  const handleRotate = () => setRotate(prev => prev + 90);

  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Close Backdrop Click */}
          <div className="absolute inset-0 cursor-zoom-out" onClick={onClose} />

          {/* Top Controls Header */}
          <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-center z-10 pointer-events-none">
            <h4 className="text-slate-300 font-bold tracking-wide pointer-events-auto">IT HUB Business Card</h4>
            <div className="flex items-center gap-3 pointer-events-auto">
              <button
                onClick={handleZoomIn}
                className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:border-cyber-cyan/40 text-slate-300 hover:text-cyber-cyan cursor-pointer transition-all duration-200"
                title="Zoom In"
              >
                <ZoomIn className="w-5 h-5" />
              </button>
              <button
                onClick={handleZoomOut}
                className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:border-cyber-cyan/40 text-slate-300 hover:text-cyber-cyan cursor-pointer transition-all duration-200"
                title="Zoom Out"
              >
                <ZoomOut className="w-5 h-5" />
              </button>
              <button
                onClick={handleRotate}
                className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:border-cyber-cyan/40 text-slate-300 hover:text-cyber-cyan cursor-pointer transition-all duration-200"
                title="Rotate"
              >
                <RotateCcw className="w-5 h-5" />
              </button>
              <button
                onClick={handleReset}
                className="px-4 py-2.5 rounded-full bg-white/5 border border-white/10 hover:border-cyber-cyan/40 text-xs font-semibold text-slate-300 hover:text-cyber-cyan cursor-pointer transition-all duration-200"
              >
                Reset
              </button>
              <button
                onClick={onClose}
                className="p-2.5 rounded-full bg-white/10 text-white hover:bg-red-500/25 hover:text-red-400 border border-white/10 hover:border-red-500/30 cursor-pointer transition-all duration-200"
                title="Close Lightbox"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Lightbox Container */}
          <motion.div
            className="relative max-w-4xl max-h-[80vh] flex items-center justify-center pointer-events-auto shadow-2xl shadow-cyan-500/5 rounded-2xl overflow-hidden"
            initial={{ scale: 0.9, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 20, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
          >
            <motion.img
              src={imageSrc}
              alt="IT HUB Business Card Lightbox"
              className="max-w-full max-h-[70vh] object-contain select-none rounded-xl"
              style={{
                scale,
                rotate: `${rotate}deg`,
              }}
              transition={{ type: 'spring', stiffness: 200, damping: 25 }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
