import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  MapPin, Phone, Mail, MessageSquare, 
  PhoneCall, ExternalLink, CalendarRange, Clock3
} from 'lucide-react';
import { BusinessCardModal } from './BusinessCardModal';

export const Contact: React.FC<{ onBookClick: () => void }> = ({ onBookClick }) => {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  
  const cardImageSrc = "/assets/business-card.png";
  const fallbackCardImageSrc = "/assets/business-card.png";

  const [currentCardSrc, setCurrentCardSrc] = useState(cardImageSrc);

  const primaryPhone = "7005227299";
  const secondaryPhone = "8414977471";
  
  const whatsappUrl = `https://wa.me/91${primaryPhone}?text=Hello%20IT%20HUB,%20I'm%20interested%20in%20your%20services!`;
  
  // Custom Google Maps Link for Swasti Market Room 26, Agartala
  // We will use standard Google Maps embed code
  const mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3650.046399066667!2d91.28258287602568!3d23.834749985474635!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3753f2c5ad114389%3A0xc3f58a36d2c4786d!2sSwasti%20Market!5e0!3m2!1sen!2sin!4v1717745000000!5m2!1sen!2sin";

  return (
    <section id="contact" className="premium-dark-section py-20 md:py-28 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] glow-bg-cyan opacity-30 z-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-14 md:mb-16">
          <motion.h3 
            className="section-eyebrow mb-3"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Locate Us
          </motion.h3>
          <motion.h2 
            className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Connect With IT HUB Agartala
          </motion.h2>
          <motion.div 
            className="section-rule mx-auto"
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          
          {/* Left Column: Business details (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            
            {/* Main Info Card */}
            <motion.div 
              className="premium-dark-card rounded-3xl p-7 md:p-8 flex flex-col gap-6"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-xl font-bold text-white tracking-wide border-b border-white/5 pb-4">
                Visit the Shop
              </h3>

              <div className="flex flex-col gap-5">
                {/* Address */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#c18a55]/10 border border-cyber-cyan/20 flex items-center justify-center text-cyber-cyan shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs text-slate-400 font-bold uppercase tracking-wider">Address Location</h4>
                    <p className="text-sm font-semibold text-slate-200 mt-1">
                      IT HUB, Swasti Market, Ground Floor, Room No. 26, Agartala, Tripura
                    </p>
                  </div>
                </div>

                {/* Phone Numbers */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#c8c0af] shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs text-slate-400 font-bold uppercase tracking-wider">Phone Contacts</h4>
                    <p className="text-sm font-semibold text-slate-200 mt-1 flex flex-wrap gap-x-4">
                      <span>+91 {primaryPhone}</span>
                      <span className="text-slate-400 font-normal">|</span>
                      <span>+91 {secondaryPhone}</span>
                    </p>
                  </div>
                </div>

                {/* Email Address */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#b9785d]/10 border border-[#b9785d]/20 flex items-center justify-center text-[#c58b72] shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs text-slate-400 font-bold uppercase tracking-wider">Email Address</h4>
                    <p className="text-sm font-semibold text-slate-200 mt-1">
                      support@ithubagartala.com
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-cyber-cyan shrink-0">
                    <Clock3 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs text-slate-400 font-bold uppercase tracking-wider">Opening Hours</h4>
                    <p className="text-sm font-semibold text-slate-200 mt-1">Monday - Saturday: 10:00 AM - 9:00 PM</p>
                    <p className="text-sm font-semibold text-slate-200 mt-1">Sunday: 10:00 AM - 6:00 PM</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons Row */}
              <div className="flex flex-wrap gap-4 mt-4 pt-6 border-t border-white/5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-xl bg-green-500 hover:bg-green-600 text-white font-bold text-xs flex items-center gap-2 cursor-pointer shadow-md shadow-green-500/10 hover:shadow-green-500/20 transition-all duration-300"
                >
                  <MessageSquare className="w-4 h-4 fill-current" />
                  WhatsApp Us
                </a>

                <a
                  href={`tel:+91${primaryPhone}`}
                  className="px-5 py-3 rounded-xl bg-cyber-gradient text-white font-bold text-xs flex items-center gap-2 cursor-pointer shadow-md border border-white/10 transition-all duration-300"
                >
                  <PhoneCall className="w-4 h-4" />
                  Call Support
                </a>

                <button
                  onClick={onBookClick}
                  className="px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 hover:text-white font-bold text-xs border border-white/10 flex items-center gap-2 cursor-pointer transition-all duration-300"
                >
                  <CalendarRange className="w-4 h-4 text-cyber-cyan" />
                  Book Service
                </button>
              </div>

            </motion.div>

            {/* Micro Business Card Preview in Contact */}
            <motion.div 
              className="premium-light-card rounded-2xl p-4 flex items-center justify-between cursor-pointer transition-all duration-300 hover:border-[#9a5d32]"

              onClick={() => setIsLightboxOpen(true)}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="flex items-center gap-4">
                <div className="w-20 aspect-[1.75] rounded-lg border border-white/10 overflow-hidden shrink-0">
                  <img
                    src={currentCardSrc}
                    alt="Mini Card Preview"
                    className="w-full h-full object-cover"
                    onError={() => {
                      if (currentCardSrc === cardImageSrc) {
                        setCurrentCardSrc(fallbackCardImageSrc);
                      }
                    }}
                  />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 tracking-wide">IT HUB Business Card</h4>
                  <p className="text-[10px] text-slate-600 mt-0.5">Click to expand, zoom and rotate</p>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-slate-400 mr-2 hover:text-cyber-cyan" />
            </motion.div>

          </div>

          {/* Right Column: Embedded Google Maps (5 cols) */}
          <motion.div 
            className="lg:col-span-5 min-h-[420px] rounded-3xl overflow-hidden premium-dark-card p-1.5"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <iframe
              title="IT HUB Google Map Location"
              src={mapEmbedUrl}
              className="w-full h-full rounded-2xl border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

        </div>
      </div>

      {/* Lightbox Modal */}
      <BusinessCardModal
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        imageSrc={currentCardSrc}
      />
    </section>
  );
};
