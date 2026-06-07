import React, { useEffect, useRef } from 'react';
import { useInView, animate } from 'framer-motion';
import { 
  Users, CheckCircle2, ShieldCheck, 
  Hourglass, DollarSign, Award, Cpu 
} from 'lucide-react';

interface StatItemProps {
  value: number;
  suffix: string;
  decimals?: number;
  label: string;
  desc: string;
  icon: React.ReactNode;
}

const StatCounter: React.FC<StatItemProps> = ({ value, suffix, decimals = 0, label, desc, icon }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView && ref.current) {
      const node = ref.current;
      const controls = animate(0, value, {
        duration: 2,
        ease: 'easeOut',
        onUpdate(latest) {
          node.textContent = latest.toFixed(decimals);
        },
      });
      return () => controls.stop();
    }
  }, [isInView, value, decimals]);

  return (
    <div 
      ref={containerRef}
      className="premium-dark-card rounded-2xl p-6 flex flex-col min-h-[210px] hover:-translate-y-1 hover:border-cyber-cyan/30 transition-all duration-300"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="w-11 h-11 rounded-xl bg-[#c18a55]/10 border border-[#d3a06c]/20 flex items-center justify-center text-[#d3a06c] shadow-inner">
          {icon}
        </div>
      </div>
      <div>
        <div className="flex items-baseline gap-0.5">
          <span ref={ref} className="text-4xl font-black text-white tracking-tight">0</span>
          <span className="text-2xl font-extrabold text-cyber-cyan">{suffix}</span>
        </div>
        <h4 className="text-sm font-bold text-white tracking-wide uppercase mt-1.5">{label}</h4>
        <p className="text-slate-300 text-sm mt-2 leading-relaxed">{desc}</p>
      </div>
    </div>
  );
};

export const WhyChooseUs: React.FC = () => {
  return (
    <section className="premium-dark-section py-20 md:py-28 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-96 h-96 glow-bg-cyan opacity-40 z-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Descriptive Story (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <h3 className="section-eyebrow">
              Why IT HUB?
            </h3>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Clear Guidance Before and After Every Purchase
            </h2>
            <div className="section-rule my-2" />
            <p className="text-slate-300 text-base leading-relaxed">
              Whether you are choosing a gaming laptop, comparing refurbished systems, or bringing in a device for repair, our team explains the options clearly and recommends what genuinely fits your needs.
            </p>
            <div className="flex flex-col gap-4 mt-2">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-cyber-cyan" />
                <span className="text-sm font-semibold text-slate-200">Honest product and repair guidance</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-cyber-cyan" />
                <span className="text-sm font-semibold text-slate-200">Reliable new and refurbished stock</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-cyber-cyan" />
                <span className="text-sm font-semibold text-slate-200">Helpful local support after your purchase</span>
              </div>
            </div>
          </div>

          {/* Right Column: Animated Stats Counters Grid (7 cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
            <StatCounter
              value={20}
              suffix="+"
              label="Years Experience"
              desc="Providing computing sales and repairs since 2005."
              icon={<Award className="w-5 h-5" />}
            />
            <StatCounter
              value={4.9}
              decimals={1}
              suffix="/ 5"
              label="Customer Rating"
              desc="Highly rated for helpful service and honest advice."
              icon={<Users className="w-5 h-5" />}
            />
            <StatCounter
              value={8}
              suffix="+"
              label="Product Categories"
              desc="Computers, printers, CCTV, UPS and accessories."
              icon={<Cpu className="w-5 h-5" />}
            />
            <StatCounter
              value={98}
              suffix="%"
              label="Service Confidence"
              desc="Careful diagnosis before repair work begins."
              icon={<ShieldCheck className="w-5 h-5" />}
            />
            <StatCounter
              value={24}
              suffix="hr"
              label="Responsive Support"
              desc="Prompt help for common repair and setup needs."
              icon={<Hourglass className="w-5 h-5" />}
            />
            <StatCounter
              value={100}
              suffix="%"
              label="Clear Pricing"
              desc="Options explained around your needs and budget."
              icon={<DollarSign className="w-5 h-5" />}
            />
          </div>

        </div>
      </div>
    </section>
  );
};
