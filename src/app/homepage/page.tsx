import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import HeroSection from './components/HeroSection';
import StorySection from './components/StorySection';
import FeaturedDishes from './components/FeaturedDishes';
import ReviewsSection from './components/ReviewsSection';
import ReservationCTA from './components/ReservationCTA';
import LocationSection from './components/LocationSection';
import Footer from './components/Footer';

export const metadata: Metadata = {
  title: 'Ristorante Tradizione Pugliese – Demo | Esempio Sito Ristorante',
  description: 'Demo dimostrativa di un sito web per ristoranti tradizionali italiani. Esempio professionale per mostrare come potrebbe apparire il sito di un ristorante locale pugliese.',
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20">
        <HeroSection />
        <StorySection />
        <FeaturedDishes />
        <ReviewsSection />
        <ReservationCTA />
        <LocationSection />
      </main>

      <Footer />
    </div>
  );
}