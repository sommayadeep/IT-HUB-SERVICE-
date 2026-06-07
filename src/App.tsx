import React, { useState, Suspense } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import { FloatingWidgets } from './components/FloatingWidgets';
import { BookingForm } from './components/BookingForm';
import { HeroSkeleton } from './components/SkeletonLoaders';



const About = React.lazy(() => import('./components/About'));
const Services = React.lazy(async () => ({ default: (await import('./components/Services')).Services }));
const Products = React.lazy(async () => ({ default: (await import('./components/Products')).Products }));
const Rentals = React.lazy(async () => ({ default: (await import('./components/Rentals')).Rentals }));
const WhyChooseUs = React.lazy(async () => ({ default: (await import('./components/WhyChooseUs')).WhyChooseUs }));
const Testimonials = React.lazy(async () => ({ default: (await import('./components/Testimonials')).Testimonials }));
const Contact = React.lazy(async () => ({ default: (await import('./components/Contact')).Contact }));
const Footer = React.lazy(async () => ({ default: (await import('./components/Footer')).Footer }));

const queryClient = new QueryClient();

function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const openBooking = () => setIsBookingOpen(true);
  const closeBooking = () => setIsBookingOpen(false);

  return (
    <QueryClientProvider client={queryClient}>
      <div className="bg-[#e7e3da] text-[#282722] min-h-screen">
        <Navbar onBookClick={openBooking} />
        <Hero onBookClick={openBooking} />
        <main>
          <Suspense fallback={<HeroSkeleton />}>
            <About />
          </Suspense>
          <Suspense fallback={<HeroSkeleton />}>
            <Services onBookClick={openBooking} />
          </Suspense>
          <Suspense fallback={<HeroSkeleton />}>
            <Products onBookClick={openBooking} />
          </Suspense>
          <Suspense fallback={<HeroSkeleton />}>
            <WhyChooseUs />
          </Suspense>
          <Suspense fallback={<HeroSkeleton />}>
            <Rentals onBookClick={openBooking} />
          </Suspense>
          <Suspense fallback={<HeroSkeleton />}>
            <Testimonials />
          </Suspense>
          <Suspense fallback={<HeroSkeleton />}>
            <Contact onBookClick={openBooking} />
          </Suspense>

        </main>
        <Suspense fallback={<div className="h-48 bg-gray-900" />}>
          <Footer />
        </Suspense>
        <FloatingWidgets />
        <BookingForm isOpen={isBookingOpen} onClose={closeBooking} />
      </div>
    </QueryClientProvider>
  );
}

export default App;
