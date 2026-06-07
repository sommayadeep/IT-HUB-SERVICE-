import React from 'react';
import { motion } from 'framer-motion';
import { Laptop, Presentation, Printer, Check, CalendarDays } from 'lucide-react';

interface RentalPlan {
  icon: React.ReactNode;
  title: string;
  price: string;
  period: string;
  desc: string;
  specs: string[];
  color: string;
}

export const Rentals: React.FC<{ onBookClick: () => void }> = ({ onBookClick }) => {
  const rentalPlans: RentalPlan[] = [
    {
      icon: <Laptop className="w-6 h-6" />,
      title: 'Laptop Rentals',
      price: '₹299',
      period: 'day',
      desc: 'High-performance laptops perfect for examinations, corporate training sessions, temporary event staff, or software developers.',
      specs: [
        'Intel Core i5/i7 Processors',
        '8GB / 16GB DDR4 RAM options',
        'Pre-loaded Windows 10/11 Pro',
        '24/7 technical support standby',
        'Bulk quantities available'
      ],
      color: 'cyan'
    },
    {
      icon: <Presentation className="w-6 h-6" />,
      title: 'Projector Rentals',
      price: '₹799',
      period: 'day',
      desc: 'Cinematic brightness and clarity projectors for business presentations, seminars, wedding screenings, and community events.',
      specs: [
        '3000+ Lumens Brightness',
        'Full HD 1080p native resolution',
        'HDMI, VGA, and USB interfaces',
        'Includes portable screen setup',
        'Setup assistant included'
      ],
      color: 'purple'
    },
    {
      icon: <Printer className="w-6 h-6" />,
      title: 'Printer Rentals',
      price: '₹1,499',
      period: 'month',
      desc: 'Heavy-duty laser and ink tank printers for corporate offices, events, and educational facilities with low per-page costs.',
      specs: [
        'Monochrome or Color Laser options',
        'High-speed duplex printing',
        'Network & Wi-Fi support enabled',
        'Free maintenance & drum service',
        'Flexible monthly agreements'
      ],
      color: 'pink'
    }
  ];

  return (
    <section id="rentals" className="premium-dark-section py-20 md:py-28 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] glow-bg-purple opacity-30 z-0 pointer-events-none" />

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
            Leasing Programs
          </motion.h3>
          <motion.h2 
            className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Flexible Equipment Rentals
          </motion.h2>
          <motion.div 
            className="section-rule mx-auto"
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          />
        </div>

        {/* Plan Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {rentalPlans.map((plan, index) => {
            const glowClass = 'hover:border-cyber-cyan/35';

            const badgeColor = 'text-cyber-cyan bg-[#c18a55]/10 border-cyber-cyan/20';

            return (
              <motion.div
                key={plan.title}
                className={`premium-dark-card rounded-3xl p-7 md:p-8 flex flex-col justify-between transition-all duration-300 ${glowClass}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
              >
                {/* Header */}
                <div className="flex flex-col gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${badgeColor}`}>
                    {plan.icon}
                  </div>
                  <h4 className="text-2xl font-bold text-white tracking-wide">{plan.title}</h4>
                  <p className="text-slate-300 text-sm leading-relaxed">{plan.desc}</p>
                </div>

                {/* Price tag */}
                <div className="my-8 flex items-baseline gap-1.5 py-4 border-y border-white/5">
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Starting at</span>
                  <span className="text-4xl font-black text-white">{plan.price}</span>
                  <span className="text-sm text-slate-400">/ {plan.period}</span>
                </div>

                {/* Specs checklist */}
                <div className="flex flex-col gap-3.5 mb-10">
                  {plan.specs.map((spec, i) => (
                    <div key={i} className="flex items-start gap-3 text-slate-200 text-sm">
                      <Check className="w-4 h-4 text-cyber-cyan shrink-0 mt-0.5" />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>

                {/* Booking Button */}
                <button
                  onClick={onBookClick}
                  className="w-full py-4 rounded-xl bg-white/5 hover:bg-cyber-gradient text-slate-200 hover:text-white font-bold text-sm border border-white/10 hover:border-cyber-cyan/35 cursor-pointer flex items-center justify-center gap-2 transition-all duration-300"
                >
                  <CalendarDays className="w-4 h-4 text-cyber-cyan" />
                  Request Rental Booking
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
