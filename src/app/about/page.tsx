import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import HeroSection from './components/HeroSection';
import FamilyStorySection from './components/FamilyStorySection';
import TimelineSection from './components/TimelineSection';
import PhilosophySection from './components/PhilosophySection';
import SuppliersSection from './components/SuppliersSection';
import AwardsSection from './components/AwardsSection';
import CTASection from './components/CTASection';

export const metadata: Metadata = {
  title: 'Esempio Sezione Chi Siamo - Demo Ristorante',
  description: 'Esempio di pagina "Chi Siamo" per siti web di ristoranti. Mostra come presentare la storia, i valori e la tradizione culinaria in modo professionale e coinvolgente.',
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      
      <div className="pt-20">
        <HeroSection />
        <FamilyStorySection />
        <TimelineSection />
        <PhilosophySection />
        <SuppliersSection />
        <AwardsSection />
        <CTASection />
      </div>
    </main>
  );
}