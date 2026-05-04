import { HeroScrollVideo as Hero } from '@/components/sections/HeroScrollVideo';
import { ThreeCases } from '@/components/sections/ThreeCases';
// Méthode V2 (ticket de caisse). Pour revenir à la timeline classique :
//   import { HowItWorks } from '@/components/sections/HowItWorks';
// puis remplacer <HowItWorksV2 /> par <HowItWorks /> ci-dessous.
import { HowItWorksV2 as HowItWorks } from '@/components/sections/HowItWorksV2';
import { Founder } from '@/components/sections/Founder';
import { FAQ } from '@/components/sections/FAQ';
import { BookingSection } from '@/components/sections/BookingSection';
import { Footer } from '@/components/sections/Footer';

export default function Home() {
  return (
    <>
      <Hero />
      <ThreeCases />
      <HowItWorks />
      <Founder />
      <BookingSection />
      <FAQ />
      <Footer />
    </>
  );
}
