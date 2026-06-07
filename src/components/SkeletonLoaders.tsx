import React from 'react';

// Hero Section Skeleton
export const HeroSkeleton: React.FC = () => {
  return (
    <div className="relative w-full h-screen bg-dark-pure flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-dark-navy opacity-50" />
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center">
        {/* Title Shimmer */}
        <div className="h-16 md:h-24 w-80 md:w-[600px] bg-white/5 rounded-xl skeleton-shimmer mb-6" />
        {/* Subheadline Shimmer */}
        <div className="h-6 w-64 md:w-96 bg-white/5 rounded-lg skeleton-shimmer mb-10" />
        {/* Buttons Shimmer */}
        <div className="flex flex-col sm:flex-row gap-4 mb-12">
          <div className="h-14 w-40 bg-white/5 rounded-full skeleton-shimmer" />
          <div className="h-14 w-40 bg-white/5 rounded-full skeleton-shimmer" />
        </div>
        {/* Badges Shimmer */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-10">
          <div className="h-10 w-28 bg-white/5 rounded-lg skeleton-shimmer" />
          <div className="h-10 w-28 bg-white/5 rounded-lg skeleton-shimmer" />
          <div className="h-10 w-28 bg-white/5 rounded-lg skeleton-shimmer" />
        </div>
      </div>
    </div>
  );
};

// Service Card Skeleton
export const ServiceCardSkeleton: React.FC = () => {
  return (
    <div className="glass-card p-6 rounded-2xl border border-white/5 flex flex-col h-72">
      <div className="w-12 h-12 rounded-xl bg-white/5 skeleton-shimmer mb-6" />
      <div className="h-6 w-3/4 bg-white/5 rounded-md skeleton-shimmer mb-4" />
      <div className="h-4 w-full bg-white/5 rounded-md skeleton-shimmer mb-2" />
      <div className="h-4 w-5/6 bg-white/5 rounded-md skeleton-shimmer mb-auto" />
      <div className="h-4 w-1/3 bg-white/5 rounded-md skeleton-shimmer mt-4" />
    </div>
  );
};

// Product Card Skeleton
export const ProductCardSkeleton: React.FC = () => {
  return (
    <div className="glass-card rounded-2xl border border-white/5 overflow-hidden flex flex-col h-[400px]">
      <div className="w-full h-56 bg-white/5 skeleton-shimmer" />
      <div className="p-6 flex flex-col flex-grow">
        <div className="h-4 w-1/4 bg-white/5 rounded-md skeleton-shimmer mb-3" />
        <div className="h-6 w-3/4 bg-white/5 rounded-md skeleton-shimmer mb-3" />
        <div className="h-4 w-full bg-white/5 rounded-md skeleton-shimmer mb-6" />
        <div className="flex justify-between items-center mt-auto">
          <div className="h-6 w-1/4 bg-white/5 rounded-md skeleton-shimmer" />
          <div className="h-10 w-24 bg-white/5 rounded-lg skeleton-shimmer" />
        </div>
      </div>
    </div>
  );
};

// Testimonial Card Skeleton
export const TestimonialSkeleton: React.FC = () => {
  return (
    <div className="glass-card p-6 rounded-2xl border border-white/5 flex flex-col h-52 min-w-[300px]">
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 rounded-full bg-white/5 skeleton-shimmer" />
        <div>
          <div className="h-4 w-24 bg-white/5 rounded-md skeleton-shimmer mb-2" />
          <div className="h-3 w-16 bg-white/5 rounded-md skeleton-shimmer" />
        </div>
      </div>
      <div className="h-4 w-full bg-white/5 rounded-md skeleton-shimmer mb-2" />
      <div className="h-4 w-5/6 bg-white/5 rounded-md skeleton-shimmer mb-2" />
      <div className="h-4 w-2/3 bg-white/5 rounded-md skeleton-shimmer" />
    </div>
  );
};

// Contact Section Skeleton
export const ContactSkeleton: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
      <div className="glass-card p-8 rounded-3xl border border-white/5 flex flex-col gap-6">
        <div className="h-8 w-1/3 bg-white/5 rounded-md skeleton-shimmer mb-4" />
        <div className="flex gap-4">
          <div className="w-10 h-10 rounded-full bg-white/5 skeleton-shimmer" />
          <div className="flex flex-col gap-2 flex-grow">
            <div className="h-4 w-1/4 bg-white/5 rounded-md skeleton-shimmer" />
            <div className="h-4 w-1/2 bg-white/5 rounded-md skeleton-shimmer" />
          </div>
        </div>
        <div className="flex gap-4">
          <div className="w-10 h-10 rounded-full bg-white/5 skeleton-shimmer" />
          <div className="flex flex-col gap-2 flex-grow">
            <div className="h-4 w-1/4 bg-white/5 rounded-md skeleton-shimmer" />
            <div className="h-4 w-1/2 bg-white/5 rounded-md skeleton-shimmer" />
          </div>
        </div>
        <div className="h-28 w-full bg-white/5 rounded-xl skeleton-shimmer mt-6" />
      </div>
      <div className="w-full h-[400px] bg-white/5 rounded-3xl skeleton-shimmer" />
    </div>
  );
};
