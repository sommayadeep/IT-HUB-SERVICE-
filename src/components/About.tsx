import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, MapPin, ShieldCheck, Wrench } from 'lucide-react';
import { BusinessCardModal } from './BusinessCardModal';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1 },
  }),
};

export default function About() {
  const [cardOpen, setCardOpen] = useState(false);

  return (
    <section id="about" className="premium-light-section py-20 md:py-28" aria-labelledby="about-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeUp}
        >
          <span className="text-[#9a5d32] text-sm font-semibold tracking-widest uppercase">Your Local Technology Shop</span>
          <h2 id="about-heading" className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3 tracking-tight">
            Retail, Repairs and Advice You Can Rely On
          </h2>
          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
            A highly-rated destination in Swasti Market for new technology, quality refurbished systems and practical technical support.
          </p>
        </motion.div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Business Card */}
          <motion.div
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeUp}
            className="flex justify-center"
          >
            <div className="relative group cursor-pointer" onClick={() => setCardOpen(true)}>
              {/* Card shadow */}
              <div className="absolute inset-0 bg-gray-200 rounded-2xl translate-y-3 translate-x-3 group-hover:translate-y-5 group-hover:translate-x-5 transition-transform duration-300" />
              {/* Card container */}
              <div className="relative bg-white rounded-2xl border border-gray-200 shadow-xl overflow-hidden">
                <img
                  src="/assets/business-card.png"
                  alt="IT Hub Agartala official business card"
                  className="w-full max-w-md object-contain group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  width={500}
                  height={300}
                />
                {/* Zoom hint */}
                <div className="absolute bottom-3 right-3 bg-black/60 text-white text-xs font-medium px-3 py-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                  Click to expand
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            custom={2}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeUp}
            className="space-y-6"
          >
            <div className="space-y-4">
              <p className="text-gray-700 text-lg leading-relaxed">
                IT Hub is a comprehensive computer and technology shop on HGB Road, serving customers who need the right device, a dependable repair, or straightforward guidance before they buy.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Our showroom covers gaming laptops and desktops, printers, CCTV systems, UPS units and everyday accessories. We are also known for carefully selected refurbished and second-hand laptops.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Customers value our staff for technical knowledge, helpful behavior and honest recommendations. Repairs are explained clearly, and products are suggested around actual needs and budgets.
              </p>
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              {[
                { icon: Award, label: 'Est. 2005', sub: '20+ years in business' },
                { icon: Wrench, label: 'Expert Engineers', sub: 'Certified technicians' },
                { icon: MapPin, label: 'Agartala, Tripura', sub: 'Locally trusted' },
                { icon: ShieldCheck, label: 'Warranty Service', sub: 'On all repairs' },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-3 p-4 premium-light-card rounded-xl">
                  <div className="w-10 h-10 rounded-xl bg-[#d9d3c8] text-[#8c5734] flex items-center justify-center shrink-0 shadow-inner" aria-hidden="true">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">{item.label}</div>
                    <div className="text-slate-600 text-xs mt-0.5">{item.sub}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-cyber-gradient text-white font-semibold px-6 py-3 rounded-xl text-sm transition-all duration-200 shadow-lg"
              >
                Get in Touch
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
              <a
                href="https://www.google.com/maps/search/IT+Hub+Agartala"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#b8afa2] text-[#4e4941] hover:border-[#9a5d32] hover:text-[#9a5d32] font-semibold px-6 py-3 rounded-xl text-sm transition-colors duration-200"
              >
                Find Us on Maps
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Business Card Modal */}
      <BusinessCardModal
        isOpen={cardOpen}
        onClose={() => setCardOpen(false)}
        imageSrc="/assets/business-card.png"
      />
    </section>
  );
}
