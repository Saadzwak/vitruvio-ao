import { Hero } from '@/components/sections/Hero';
import { Constat } from '@/components/sections/Constat';
import { Solution } from '@/components/sections/Solution';
import { PourQui } from '@/components/sections/PourQui';
import { Modele } from '@/components/sections/Modele';
import { Securite } from '@/components/sections/Securite';
import { FAQ } from '@/components/sections/FAQ';
import { Footer } from '@/components/sections/Footer';

export default function Home() {
  return (
    <>
      <Hero />
      <Constat />
      <Solution />
      <PourQui />
      <Modele />
      <Securite />
      <FAQ />
      <Footer />
    </>
  );
}
