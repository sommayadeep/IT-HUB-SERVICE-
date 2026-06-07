import React from 'react';
import { motion } from 'framer-motion';
import { 
  Laptop, Monitor, Cpu, Gamepad2, 
  Printer, Video, Network, ShieldCheck, ArrowUpRight 
} from 'lucide-react';

interface ServiceItem {
  icon: React.ReactNode;
  title: string;
  desc: string;
  highlight: string;
}

const ServiceCard: React.FC<{ service: ServiceItem; index: number; onBookClick: () => void }> = ({ service, index, onBookClick }) => {
  return (
    <motion.div
      className="premium-dark-card rounded-2xl p-6 md:p-7 hover:border-cyber-cyan/35 cursor-default relative transition-all duration-300 flex flex-col min-h-[330px]"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      whileHover={{ y: -5 }}
    >
      {/* Icon Wrapper */}
      <div 
        className="w-12 h-12 rounded-xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 flex items-center justify-center text-cyber-cyan mb-6 shadow-inner"
      >
        {service.icon}
      </div>

      {/* Heading */}
      <h4 
        className="text-xl font-bold text-white mb-3 tracking-wide"
      >
        {service.title}
      </h4>

      {/* Description */}
      <p 
        className="text-slate-300 text-sm leading-relaxed mb-auto"
      >
        {service.desc}
      </p>

      {/* Action CTA link */}
      <div 
        className="mt-6 flex justify-between items-center pt-4 border-t border-white/5"
      >
        <span className="text-[11px] text-[#d3a06c] font-bold uppercase tracking-wider">{service.highlight}</span>
        <button
          onClick={onBookClick}
          className="p-1 rounded-full bg-white/5 hover:bg-cyber-gradient text-slate-400 hover:text-white cursor-pointer hover:shadow-md border border-white/5 transition-all duration-300"
          title={`Book ${service.title}`}
        >
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
};

interface ServicesProps {
  onBookClick: () => void;
}

export const Services: React.FC<ServicesProps> = ({ onBookClick }) => {
  const servicesData: ServiceItem[] = [
    {
      icon: <Laptop className="w-6 h-6" />,
      title: 'Laptop Repair',
      desc: 'Expert diagnostic testing, motherboard circuit repair, screen replacements, hinge rebuilds, and power issues on all major brands.',
      highlight: 'Hardware Diagnostics'
    },
    {
      icon: <Monitor className="w-6 h-6" />,
      title: 'Desktop Repair',
      desc: 'Fixing slow boot speeds, software crashes, failing drives, cooling optimization, and clean operating system re-installations.',
      highlight: 'System Tune-Ups'
    },
    {
      icon: <Cpu className="w-6 h-6" />,
      title: 'Chip-Level Repair',
      desc: 'Certified micro-soldering, IC controller replacement, BIOS programming, socket replacement, and complex water-damage recoveries.',
      highlight: 'Micro-soldering'
    },
    {
      icon: <Gamepad2 className="w-6 h-6" />,
      title: 'Gaming PC Builds',
      desc: 'Custom configuration matching your FPS goals. Expert cabling, liquid cooling configuration, thermal paste testing, and benchmarking.',
      highlight: 'Peak Performance'
    },
    {
      icon: <Printer className="w-6 h-6" />,
      title: 'Printer Repair',
      desc: 'Fixing paper jams, roller replacements, laser toner errors, scanner calibrations, and Wi-Fi printer connectivity issues.',
      highlight: 'Office Equipment'
    },
    {
      icon: <Video className="w-6 h-6" />,
      title: 'CCTV Installation',
      desc: 'Full commercial/residential surveillance layout design, remote IP access setup, NVR installation, and security configuration.',
      highlight: '24/7 Security'
    },
    {
      icon: <Network className="w-6 h-6" />,
      title: 'Networking Solutions',
      desc: 'LAN/WAN routing installations, structural cabling, switch configuration, Wi-Fi coverage extension, and local server setups.',
      highlight: 'Structural Cables'
    },
    {
      icon: <ShieldCheck className="w-6 h-6" />,
      title: 'Annual Maintenance (AMC)',
      desc: 'Preventative care contracts for local businesses, schools, and offices. Routine inspections, backups, and software patches.',
      highlight: 'Enterprise Care'
    }
  ];

  return (
    <section id="services" className="premium-dark-section py-20 md:py-28 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] glow-bg-cyan opacity-40 z-0 pointer-events-none" />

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
            Workshop & Support
          </motion.h3>
          <motion.h2 
            className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Practical Service for Everyday Technology
          </motion.h2>
          <motion.div 
            className="section-rule mx-auto"
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesData.map((service, index) => (
            <ServiceCard 
              key={service.title} 
              service={service} 
              index={index} 
              onBookClick={onBookClick} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};
