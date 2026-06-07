import React from 'react';
import { Cpu, MapPin, Phone } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  // Structured Data / Local Business Schema
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "IT HUB",
    "image": "https://www.ithubagartala.com/business-card.png",
    "@id": "https://www.ithubagartala.com/#localbusiness",
    "url": "https://www.ithubagartala.com",
    "telephone": "+917005227299",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Swasti Market, Ground Floor, Room No. 26",
      "addressLocality": "Agartala",
      "addressRegion": "Tripura",
      "postalCode": "799001",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 23.83475,
      "longitude": 91.28258
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "10:00",
        "closes": "21:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Sunday",
        "opens": "10:00",
        "closes": "18:00"
      }
    ]
  };

  return (
    <footer className="premium-dark-section border-t border-white/10 pt-16 pb-8 relative overflow-hidden z-10">
      
      {/* Hidden JSON-LD Schema Script for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        
        {/* Col 1: Brand details */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-cyber-gradient flex items-center justify-center text-white">
              <Cpu className="w-4.5 h-4.5" />
            </div>
            <span className="font-extrabold text-xl tracking-wider text-white">
              IT HUB
            </span>
          </div>
          <p className="text-slate-400 text-xs leading-relaxed max-w-xs">
            A trusted computer shop in Swasti Market for gaming systems, refurbished laptops, accessories and dependable repair support.
          </p>
        </div>

        {/* Col 2: Navigation Links */}
        <div className="flex flex-col gap-3">
          <h4 className="text-sm font-bold text-white tracking-wider uppercase">Quick Navigation</h4>
          <div className="flex flex-col gap-2.5 text-xs text-slate-400">
            <a href="#home" className="hover:text-cyber-cyan transition-colors">Home Page</a>
            <a href="#about" className="hover:text-cyber-cyan transition-colors">About Story</a>
            <a href="#services" className="hover:text-cyber-cyan transition-colors">Engineering Services</a>
            <a href="#showcase" className="hover:text-cyber-cyan transition-colors">Product Showroom</a>
            <a href="#rentals" className="hover:text-cyber-cyan transition-colors">Equipment Rentals</a>
            <a href="#contact" className="hover:text-cyber-cyan transition-colors">Contact Details</a>
          </div>
        </div>

        {/* Col 3: Services Summary */}
        <div className="flex flex-col gap-3">
          <h4 className="text-sm font-bold text-white tracking-wider uppercase">Our Core Expertise</h4>
          <div className="flex flex-col gap-2.5 text-xs text-slate-400">
            <span>New & refurbished laptops</span>
            <span>Gaming desktops & accessories</span>
            <span>Laptop, desktop & printer repair</span>
            <span>CCTV systems & installation</span>
            <span>UPS units & power support</span>
          </div>
        </div>

        {/* Col 4: Reach Out */}
        <div className="flex flex-col gap-3.5">
          <h4 className="text-sm font-bold text-white tracking-wider uppercase">Connect</h4>
          <p className="text-xs text-slate-400 flex items-center gap-2.5">
            <Phone className="w-4 h-4 text-cyber-cyan shrink-0" />
            +91 7005227299 / 8414977471
          </p>
          <p className="text-xs text-slate-400 flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-cyber-cyan shrink-0 mt-0.5" />
            Swasti Market, Ground Floor, Room 26, Agartala, Tripura
          </p>
          <p className="text-xs text-slate-400 leading-relaxed">
            Mon-Sat: 10:00 AM-9:00 PM<br />Sunday: 10:00 AM-6:00 PM
          </p>
          
          {/* Social Icons */}
          <div className="flex items-center gap-3 mt-2">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow IT HUB on Facebook"
              className="p-2 rounded-lg bg-white/5 border border-white/5 hover:border-cyber-cyan/30 text-slate-400 hover:text-cyber-cyan cursor-pointer transition-all duration-200"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
              </svg>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Connect with IT HUB on LinkedIn"
              className="p-2 rounded-lg bg-white/5 border border-white/5 hover:border-cyber-cyan/30 text-slate-400 hover:text-cyber-cyan cursor-pointer transition-all duration-200"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
          </div>
        </div>

      </div>

      {/* Copyright line */}
      <div className="max-w-7xl mx-auto px-6 border-t border-white/5 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-slate-500 font-medium">
        <span>© {currentYear} IT HUB Agartala. All Rights Reserved.</span>
        <div className="flex gap-4">
          <a href="#" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
          <span>•</span>
          <a href="#" className="hover:text-slate-400 transition-colors">Terms of Service</a>
        </div>
      </div>

    </footer>
  );
};
