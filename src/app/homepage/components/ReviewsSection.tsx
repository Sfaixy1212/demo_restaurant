'use client';

import { useState, useEffect } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface Review {
  id: number;
  name: string;
  role: string;
  rating: number;
  comment: string;
  image: string;
  alt: string;
  date: string;
}

interface ReviewsSectionProps {
  className?: string;
}

const ReviewsSection = ({ className = '' }: ReviewsSectionProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [currentReview, setCurrentReview] = useState(0);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const reviews: Review[] = [
  {
    id: 1,
    name: 'Maria Bianchi',
    role: 'Cliente Abituale',
    rating: 5,
    comment: 'Un\'esperienza culinaria autentica! Il cibo è delizioso e l\'atmosfera ti fa sentire come a casa. La focaccia barese è la migliore che abbia mai assaggiato. Tornerò sicuramente!',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1bee6b9a2-1763299898908.png",
    alt: 'Smiling middle-aged woman with brown hair in casual attire',
    date: '15 Gennaio 2026'
  },
  {
    id: 2,
    name: 'Giovanni Russo',
    role: 'Food Blogger',
    rating: 5,
    comment: 'Ho visitato molti ristoranti italiani, ma Il Pane e le Rose si distingue per la sua autenticità. Le orecchiette sono fatte a mano e si sente la differenza. Servizio impeccabile!',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_17d49a222-1763294222812.png",
    alt: 'Professional man with short dark hair wearing blue shirt smiling at camera',
    date: '10 Gennaio 2026'
  },
  {
    id: 3,
    name: 'Sophie Laurent',
    role: 'Turista da Parigi',
    rating: 5,
    comment: 'Magnifique! We discovered this gem during our trip to Bari. The food was exceptional, and the staff made us feel so welcome. A true taste of Puglia. Highly recommended!',
    image: "https://images.unsplash.com/photo-1600367063031-df1ef030fcf7",
    alt: 'Young woman with blonde hair and bright smile in outdoor setting',
    date: '5 Gennaio 2026'
  }];


  useEffect(() => {
    if (!isHydrated) return;

    const interval = setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % reviews.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [isHydrated, reviews.length]);

  const handlePrevious = () => {
    setCurrentReview((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const handleNext = () => {
    setCurrentReview((prev) => (prev + 1) % reviews.length);
  };

  return (
    <section className={`py-20 bg-background ${className}`}>
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-primary font-headline text-lg">Recensioni</span>
          <h2 className="font-accent text-4xl md:text-5xl text-foreground mt-2 mb-4">
            Cosa Dicono i Nostri Ospiti
          </h2>
          
          {/* Google Rating */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <div className="flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) =>
                <Icon
                  key={i}
                  name="StarIcon"
                  size={24}
                  variant="solid"
                  className="text-accent" />

                )}
              </div>
              <span className="font-headline text-2xl text-foreground">4.9</span>
            </div>
            <div className="w-px h-8 bg-border" />
            <div className="text-muted-foreground font-body">
              <div className="font-semibold">850+ Recensioni</div>
              <div className="text-sm">su Google</div>
            </div>
          </div>
        </div>

        {/* Reviews Carousel */}
        <div className="max-w-4xl mx-auto relative">
          <div className="bg-card rounded-lg shadow-card p-8 md:p-12">
            {/* Review Content */}
            <div className="text-center">
              {/* Avatar */}
              <div className="w-20 h-20 mx-auto mb-6 rounded-full overflow-hidden border-4 border-primary/20">
                <AppImage
                  src={reviews[currentReview].image}
                  alt={reviews[currentReview].alt}
                  width={80}
                  height={80}
                  className="object-cover" />

              </div>

              {/* Stars */}
              <div className="flex justify-center gap-1 mb-6">
                {[...Array(reviews[currentReview].rating)].map((_, i) =>
                <Icon
                  key={i}
                  name="StarIcon"
                  size={20}
                  variant="solid"
                  className="text-accent" />

                )}
              </div>

              {/* Comment */}
              <blockquote className="text-foreground font-body text-lg md:text-xl leading-relaxed mb-6 italic">
                &quot;{reviews[currentReview].comment}&quot;
              </blockquote>

              {/* Author */}
              <div>
                <div className="font-headline text-xl text-foreground">
                  {reviews[currentReview].name}
                </div>
                <div className="text-muted-foreground font-body text-sm">
                  {reviews[currentReview].role} • {reviews[currentReview].date}
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={handlePrevious}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 w-12 h-12 bg-primary text-primary-foreground rounded-full shadow-lg hover:bg-opacity-90 transition-all duration-300 flex items-center justify-center"
            aria-label="Previous review">

            <Icon name="ChevronLeftIcon" size={24} variant="outline" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 w-12 h-12 bg-primary text-primary-foreground rounded-full shadow-lg hover:bg-opacity-90 transition-all duration-300 flex items-center justify-center"
            aria-label="Next review">

            <Icon name="ChevronRightIcon" size={24} variant="outline" />
          </button>

          {/* Indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {reviews.map((_, index) =>
            <button
              key={index}
              onClick={() => setCurrentReview(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
              currentReview === index ?
              'bg-primary w-8' : 'bg-border hover:bg-primary/50'}`
              }
              aria-label={`Go to review ${index + 1}`} />

            )}
          </div>
        </div>

        {/* Trust Badges */}
        <div className="grid md:grid-cols-3 gap-8 mt-16 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-success/10 rounded-full flex items-center justify-center">
              <Icon name="CheckBadgeIcon" size={32} variant="solid" className="text-success" />
            </div>
            <h3 className="font-headline text-lg text-foreground mb-2">Certificato di Qualità</h3>
            <p className="text-sm text-muted-foreground font-body">
              Riconosciuto dalla Camera di Commercio di Bari
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-accent/10 rounded-full flex items-center justify-center">
              <Icon name="TrophyIcon" size={32} variant="solid" className="text-accent" />
            </div>
            <h3 className="font-headline text-lg text-foreground mb-2">Premio Eccellenza</h3>
            <p className="text-sm text-muted-foreground font-body">
              Miglior Ristorante Tradizionale 2025
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-secondary/10 rounded-full flex items-center justify-center">
              <Icon name="HeartIcon" size={32} variant="solid" className="text-secondary" />
            </div>
            <h3 className="font-headline text-lg text-foreground mb-2">Amato dalla Comunità</h3>
            <p className="text-sm text-muted-foreground font-body">
              Oltre 1000 clienti soddisfatti ogni mese
            </p>
          </div>
        </div>
      </div>
    </section>);

};

export default ReviewsSection;