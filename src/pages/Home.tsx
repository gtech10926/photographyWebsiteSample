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
import { PlanDock } from '@/components/plan/PlanSwitcher';
import { HeroProfessional } from '@/components/sections/pro/HeroProfessional';
import { PhotoRibbon } from '@/components/sections/pro/PhotoRibbon';
import { ServicesProfessional } from '@/components/sections/pro/ServicesProfessional';
import { StoryStack } from '@/components/sections/pro/StoryStack';
import { HeroBusiness } from '@/components/sections/biz/HeroBusiness';
import { SignatureStories } from '@/components/sections/biz/SignatureStories';
import { PhotoWall3D } from '@/components/sections/biz/PhotoWall3D';
import { ServicesBusiness } from '@/components/sections/biz/ServicesBusiness';
import { ReviewsBusiness } from '@/components/sections/biz/ReviewsBusiness';

export default function Home() {
  const { plan, has } = usePlan();
  const id = plan.id;
  return (
    <BookingProvider>
      {/* data-plan switches the accent palette (see index.css); the key remounts sections so their
          entrance animations replay after switching package. */}
      <div data-plan={id}>
      <div key={id}>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-ivory focus:px-4 focus:py-2">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        {id === 'starter' && <Hero />}
        {id === 'professional' && <HeroProfessional />}
        {id === 'business' && <HeroBusiness />}
        <About />
        {id === 'professional' && <PhotoRibbon />}
        {id === 'business' && <PhotoWall3D />}
        <Portfolio />
        {id === 'business' && <SignatureStories />}
        {id === 'professional' ? <ServicesProfessional /> : id === 'business' ? <ServicesBusiness /> : <Services />}
        {has('booking') !== 'none' && <Availability />}
        {has('films') && <Films />}
        {has('testimonials') && (id === 'professional' ? <StoryStack /> : id === 'business' ? <ReviewsBusiness /> : <Testimonials />)}
        <Instagram />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
      </div>
      <PlanDock />
      </div>
    </BookingProvider>
  );
}
