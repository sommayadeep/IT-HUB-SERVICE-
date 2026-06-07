import React from 'react';
import { Star, Quote } from 'lucide-react';

interface TestimonialItem {
  name: string;
  role: string;
  comment: string;
  rating: number;
  date: string;
}

export const Testimonials: React.FC = () => {
  const reviews: TestimonialItem[] = [
    {
      name: 'Subhankar Dey',
      role: 'Competitive Gamer',
      comment: 'IT HUB built my dream gaming PC (RTX 4080 + Ryzen 9). The cable management is clean and the thermals are perfect. Best custom PC builder in Agartala!',
      rating: 5,
      date: '2 weeks ago'
    },
    {
      name: 'Riya Sen',
      role: 'Software Architect',
      comment: 'My MacBook had a short circuit and local shops said the motherboard needed to be replaced. IT HUB repaired it at the chip-level for a fraction of the cost. Extremely grateful!',
      rating: 5,
      date: '1 month ago'
    },
    {
      name: 'Abhijit Paul',
      role: 'Office Administrator',
      comment: 'We have been renting 10 laptops and a heavy-duty laser printer for our temporary center from IT HUB. Their support is excellent. Highly recommended.',
      rating: 5,
      date: '3 months ago'
    },
    {
      name: 'Debashree Barman',
      role: 'Content Creator',
      comment: 'Super fast service. Got my screen replaced in just 3 hours. Diagnostic check was free and they clearly explained the pricing before starting. Very professional.',
      rating: 5,
      date: '4 months ago'
    },
    {
      name: 'Vikramjit Sinha',
      role: 'Security consultant',
      comment: 'IT HUB installed a 8-camera IP CCTV network at our residential compound. Clean wiring, remote access works flawlessly on our phones. Great service.',
      rating: 5,
      date: '6 months ago'
    }
  ];

  // Duplicate the list to create a seamless looping marquee effect
  const doubleReviews = [...reviews, ...reviews];

  return (
    <section className="premium-dark-section py-20 md:py-28 relative overflow-hidden">
      {/* Inline styles for self-contained high-perf CSS marquee */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee-scroll {
          animation: marquee 35s linear infinite;
        }
        .animate-marquee-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>

      <div className="absolute top-0 left-0 w-full h-full bg-dark-radial opacity-30 z-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h3 className="section-eyebrow mb-3">
            Client Success
          </h3>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6">
            Trusted by Hundreds in Tripura
          </h2>
          <div className="section-rule mx-auto" />
        </div>
      </div>

      {/* Marquee Wrapper with soft edge fades */}
      <div className="relative z-10 w-full overflow-hidden select-none py-4">
        {/* Left and Right Fade Overlays */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#1b1b18] to-transparent z-20 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#1b1b18] to-transparent z-20 pointer-events-none" />

        <div className="flex w-[200%] animate-marquee-scroll gap-6">
          {doubleReviews.map((review, idx) => (
            <div
              key={idx}
              className="premium-dark-card rounded-2xl p-6 md:p-7 w-[330px] md:w-[420px] shrink-0 flex flex-col justify-between"
            >
              <div>
                {/* Rating */}
                <div className="flex items-center gap-1.5 mb-4">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>

                {/* Comment */}
                <p className="text-slate-200 text-sm leading-relaxed relative mb-6">
                  <Quote className="w-8 h-8 text-cyber-cyan/10 absolute -top-4 -left-3 rotate-180 -z-10" />
                  "{review.comment}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="flex justify-between items-center pt-4 border-t border-white/5">
                <div>
                  <h4 className="text-sm font-bold text-white tracking-wide">{review.name}</h4>
                  <span className="text-xs text-slate-400 font-semibold">{review.role}</span>
                </div>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{review.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
