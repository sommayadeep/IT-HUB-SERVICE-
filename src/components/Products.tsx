import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';

interface ProductItem {
  id: string;
  name: string;
  category: string;
  price: string;
  rating: number;
  image: string;
  desc: string;
  badge?: string;
  specs: string[];
  isSpecial?: boolean;
}

export const Products: React.FC<{ onBookClick: () => void }> = ({ onBookClick }) => {
  const [activeTab, setActiveTab] = useState('all');
  
  // Mousepad Image (strictly local asset under /public/assets)
  const mousepadSrc = "/assets/hexa-mousepad.png";
  // kept for backward compatibility; same asset
  const fallbackMousepadSrc = "/assets/hexa-mousepad.png";
  const [currentMousepadSrc, setCurrentMousepadSrc] = useState(mousepadSrc);



  // Mouse tilt tracking states for the special mousepad card
  const specialCardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [lightPos, setLightPos] = useState({ x: 50, y: 50 });

  const handleSpecialMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!specialCardRef.current) return;
    const rect = specialCardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    // Tilt calculations
    const rotX = -((mouseY - height / 2) / (height / 2)) * 12;
    const rotY = ((mouseX - width / 2) / (width / 2)) * 12;
    
    // Light reflection coordinates in percentage
    const lightX = (mouseX / width) * 100;
    const lightY = (mouseY / height) * 100;

    setTilt({ x: rotX, y: rotY });
    setLightPos({ x: lightX, y: lightY });
  };

  const handleSpecialMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setLightPos({ x: 50, y: 50 });
  };

  const categories = [
    { id: 'all', name: 'All Products' },
    { id: 'gaming', name: 'Gaming Gear' },
    { id: 'laptops', name: 'Refurbished Laptops' },
    { id: 'accessories', name: 'Accessories' },
    { id: 'printers', name: 'Printers' },
    { id: 'ups', name: 'UPS & Power' },
  ];

  const productsData: ProductItem[] = [
    {
      id: 'mousepad-1',
      name: 'HEXA Gaming Mouse Pad (IT HUB Edition)',
      category: 'gaming',
      price: '₹1,299',
      rating: 5,
      image: mousepadSrc,
      desc: 'Premium ultra-smooth micro-woven texture optimized for optical tracking. Premium stitched edges and a steady non-slip rubber base.',
      badge: 'Bestseller',
      specs: ['Size: 900x400x4mm', 'Micro-Woven Textures', 'Anti-Slip Base', 'Fluid Control'],
      isSpecial: true,
    },
    // Note: Repo assets only include the HEXA mousepad image.
    // To comply with “no remote/AI images”, other showcase cards reuse the same local asset.
    {
      id: 'laptop-1',
      name: 'Certified Refurbished Laptops (On Request)',
      category: 'laptops',
      price: 'From ₹14,999',
      rating: 4.8,
      image: fallbackMousepadSrc,
      desc: 'Quality-tested and professionally serviced laptops available on-demand. Ask for configurations that match your budget and workload.',
      badge: 'Trusted Quality',
      specs: ['Genuine Parts', 'Clean Diagnostics', 'Service Warranty', 'Fast Turnaround'],
    },
    {
      id: 'keyboard-1',
      name: 'Accessories Desk Setup (Curated)',
      category: 'accessories',
      price: 'From ₹1,299',
      rating: 4.7,
      image: fallbackMousepadSrc,
      desc: 'Curated peripherals sourced for reliability—ideal for study desks and office workstations.',
      badge: 'Curated',
      specs: ['Daily-Use Tested', 'Reliable Brands', 'Clean Setup', 'Value Pricing'],
    },
    {
      id: 'printer-1',
      name: 'Printer Servicing & Supply',
      category: 'printers',
      price: 'From ₹999',
      rating: 4.6,
      image: fallbackMousepadSrc,
      desc: 'Repair, servicing, and optimized printing setup for home/office workflows.',
      badge: 'Service First',
      specs: ['Jam Fix', 'Calibration', 'Wireless Setup', 'Low-Cost Guidance'],
    },
    {
      id: 'ups-1',
      name: 'UPS & Power Backup',
      category: 'ups',
      price: 'From ₹4,999',
      rating: 4.8,
      image: fallbackMousepadSrc,
      desc: 'Reliable power backup recommendations and servicing to protect your devices from sudden outages.',
      badge: 'Power Protection',
      specs: ['Surge Protection', 'AVR Support', 'Device Safety', 'Practical Sizing'],
    }
  ];

  const filteredProducts = activeTab === 'all' 
    ? productsData 
    : productsData.filter(p => p.category === activeTab);

  return (
    <section id="showcase" className="premium-light-section py-20 md:py-28 relative overflow-hidden">

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h3 
            className="text-[#9a5d32] text-xs font-extrabold uppercase tracking-[0.18em] mb-3"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            In-Store Selection
          </motion.h3>
          <motion.h2 
            className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#111827] mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Technology for Work, Home and Gaming
          </motion.h2>
          <motion.div 
            className="section-rule mx-auto"
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          />
        </div>

        {/* Tab Controls */}
        <div className="flex flex-wrap justify-center items-center gap-3 mb-16">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider cursor-pointer border transition-all duration-300 ${
                activeTab === cat.id
                  ? 'bg-cyber-gradient text-white border-[#9a5d32] shadow-md'
                  : 'premium-light-card text-[#4e4941] border-white/40 hover:text-[#8c5734]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => {
              if (product.isSpecial) {
                // SPECIAL DISPLAY: HEXA Gaming Mouse Pad
                return (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4 }}
                    className="md:col-span-2 lg:col-span-3 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center premium-dark-card p-7 md:p-10 rounded-3xl relative overflow-hidden"
                  >
                    {/* Glowing highlight borders */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#c18a55]/5 via-transparent to-[#8f8976]/5 pointer-events-none" />

                    {/* Left Column: Interactive 3D Product Plate */}
                    <div className="lg:col-span-6 flex justify-center items-center">
                      <div 
                        className="perspective-[1000px] w-full max-w-[420px] aspect-[1.75] cursor-pointer"
                        onMouseMove={handleSpecialMouseMove}
                        onMouseLeave={handleSpecialMouseLeave}
                      >
                        <motion.div
                          ref={specialCardRef}
                          style={{
                            rotateX: tilt.x,
                            rotateY: tilt.y,
                            transformStyle: 'preserve-3d',
                          }}
                          className="w-full h-full rounded-2xl border border-white/15 overflow-hidden shadow-2xl relative bg-[#24231f] p-1"
                          whileHover={{ scale: 1.04 }}
                          transition={{ type: 'spring', stiffness: 450, damping: 20 }}
                        >
                          {/* Lighting Overlay */}
                          <div 
                            className="absolute inset-0 pointer-events-none z-10 transition-opacity duration-300"
                            style={{
                              background: `radial-gradient(circle 180px at ${lightPos.x}% ${lightPos.y}%, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0) 100%)`,
                            }}
                          />

                          <img
                            src={currentMousepadSrc}
                            alt="HEXA Gaming Mouse Pad Full"
                            className="w-full h-full object-cover rounded-xl select-none"
                            onError={() => {
                              if (currentMousepadSrc === mousepadSrc) {
                                setCurrentMousepadSrc(fallbackMousepadSrc);
                              }
                            }}
                          />

                          {/* 3D Depth Spec overlay tag */}
                          <div 
                            className="absolute bottom-4 right-4 bg-cyber-gradient text-[10px] text-white font-extrabold uppercase tracking-widest px-3 py-1.5 rounded-full border border-white/15 shadow-md pointer-events-none"
                            style={{ transform: 'translateZ(30px)' }}
                          >
                            3D Interactive View
                          </div>
                        </motion.div>
                      </div>
                    </div>

                    {/* Right Column: Descriptions & Details */}
                    <div className="lg:col-span-6 flex flex-col gap-5">
                      <div className="flex flex-wrap gap-2.5">
                        <span className="px-3 py-1 rounded-md bg-[#c18a55]/10 text-cyber-cyan text-xs font-bold uppercase tracking-wider border border-cyber-cyan/20">
                          {product.badge}
                        </span>
                        <span className="px-3 py-1 rounded-md bg-white/5 text-[#c8c0af] text-xs font-bold uppercase tracking-wider border border-white/10">
                          Exclusive Gear
                        </span>
                      </div>

                      <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white leading-tight">
                        {product.name}
                      </h3>

                      <p className="text-slate-400 text-sm leading-relaxed">
                        {product.desc}
                      </p>

                      {/* Specs */}
                      <div className="grid grid-cols-2 gap-3 mt-2">
                        {product.specs.map((spec, i) => (
                          <div key={i} className="flex items-center gap-2 text-slate-300 text-xs">
                            <div className="w-1.5 h-1.5 rounded-full bg-cyber-cyan" />
                            <span>{spec}</span>
                          </div>
                        ))}
                      </div>

                      {/* Price & Booking Trigger */}
                      <div className="flex items-center justify-between mt-6 pt-5 border-t border-white/5">
                        <div className="flex flex-col">
                          <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Special Retail Price</span>
                          <span className="text-3xl font-black text-white">{product.price}</span>
                        </div>
                        <button
                          onClick={onBookClick}
                          className="px-6 py-3 rounded-full bg-cyber-gradient text-white text-sm font-bold shadow-lg shadow-cyber-cyan/25 hover:shadow-cyber-cyan/45 cursor-pointer flex items-center gap-2 border border-cyber-cyan/20"
                        >
                          <ShoppingBag className="w-4 h-4" />
                          Order Product
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              }

              // STANDARD CARDS (Laptops, UPS, Printers, Keyboards)
              return (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="premium-dark-card rounded-2xl hover:border-cyber-cyan/30 overflow-hidden flex flex-col min-h-[430px]"
                  whileHover={{ y: -6 }}
                >
                  <div className="relative w-full h-48 bg-slate-900 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover select-none transition-transform duration-500 hover:scale-105"
                      loading="lazy"
                    />
                    {product.badge && (
                      <span className="absolute top-4 left-4 bg-cyber-gradient text-white text-[9px] font-bold uppercase tracking-wider px-2 py-1 rounded shadow-md border border-cyber-cyan/30">
                        {product.badge}
                      </span>
                    )}
                  </div>

                  <div className="p-5 flex flex-col flex-grow">
                    <span className="text-[10px] text-cyber-cyan font-bold uppercase tracking-wider mb-1.5">{product.category}</span>
                    <h4 className="text-lg font-bold text-white mb-2 line-clamp-1">{product.name}</h4>
                    <p className="text-slate-400 text-xs line-clamp-2 leading-relaxed mb-4">{product.desc}</p>
                    
                    {/* Mini Specs */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {product.specs?.slice(0, 2).map((spec, index) => (
                        <span key={index} className="text-[10px] bg-white/5 px-2 py-0.5 rounded text-slate-300">
                          {spec}
                        </span>
                      ))}
                    </div>

                    <div className="flex justify-between items-center mt-auto pt-4 border-t border-white/5">
                      <span className="text-lg font-black text-white">{product.price}</span>
                      <button
                        onClick={onBookClick}
                        className="px-4 py-2 rounded-lg bg-white/5 hover:bg-cyber-gradient text-slate-300 hover:text-white text-xs font-semibold cursor-pointer border border-white/5 hover:border-cyber-cyan/20 transition-all duration-300"
                      >
                        Order Now
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
