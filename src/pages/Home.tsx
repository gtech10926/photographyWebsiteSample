import { BookingProvider } from '@/hooks/BookingContext';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FloatingActions } from '@/components/layout/FloatingActions';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Portfolio } from '@/components/sections/Portfolio';
import { Services } from '@/components/sections/Services';
import { Availability } from '@/components/sections/Availability';
import { Films } from '@/components/sections/Films';
import { Instagram } from '@/components/sections/Instagram';
import { Testimonials } from '@/components/sections/Testimonials';
import { Contact } from '@/components/sections/Contact';
import { usePlan } from '@/hooks/PlanContext';

export default function Home() {
  const { has } = usePlan();
  return (
    <BookingProvider>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-ivory focus:px-4 focus:py-2">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Portfolio />
        <Services />
        {has('booking') !== 'none' && <Availability />}
        {has('films') && <Films />}
        {has('testimonials') && <Testimonials />}
        <Instagram />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </BookingProvider>
  );
}
