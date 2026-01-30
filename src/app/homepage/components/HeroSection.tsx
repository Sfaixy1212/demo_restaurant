'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';

interface HeroSectionProps {
  className?: string;
}

const HeroSection = ({ className = '' }: HeroSectionProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const heroSlides = [
  {
    image: "https://images.unsplash.com/photo-1618386304066-8b2707d06631",
    alt: 'Rustic Italian pasta dish with fresh tomatoes and basil on wooden table',
    title: 'Un Esempio di Sito per Ristoranti',
    subtitle: 'Demo Website Example for Traditional Restaurants'
  },
  {
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1488ff4b5-1767889444612.png",
    alt: 'Freshly baked Italian bread with golden crust on rustic wooden board',
    title: 'Layout Professionale Dimostrativo',
    subtitle: 'Professional Demo Layout'
  },
  {
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1c2b3d236-1767009263868.png",
    alt: 'Traditional wood-fired pizza with fresh mozzarella and basil leaves',
    title: 'Esempio di Presentazione Online',
    subtitle: 'Example of Online Presentation'
  }];


  useEffect(() => {
    if (!isHydrated) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isHydrated, heroSlides.length]);

  const handleSlideChange = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <section className={`relative h-screen min-h-[600px] overflow-hidden ${className}`}>
      {/* Hero Slides */}
      <div className="absolute inset-0">
        {heroSlides.map((slide, index) =>
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
          currentSlide === index ? 'opacity-100' : 'opacity-0'}`
          }>

            <AppImage
            src={slide.image}
            alt={slide.alt}
            fill
            className="object-cover"
            priority={index === 0} />

            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="relative h-full container mx-auto px-4 flex items-center">
        <div className="max-w-3xl text-white">
          <div className="mb-6">
            <h1 className="font-accent text-5xl md:text-7xl lg:text-8xl mb-4 leading-tight">
              {heroSlides[currentSlide].title}
            </h1>
            <p className="font-headline text-2xl md:text-3xl text-white/90">
              {heroSlides[currentSlide].subtitle}
            </p>
          </div>

          <p className="text-lg md:text-xl mb-8 text-white/80 max-w-2xl leading-relaxed">
            Questo esempio mostra come un ristorante tradizionale pugliese potrebbe presentarsi online. 
            Layout pensato per attività di ristorazione con focus su tradizione e autenticità.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/reservations"
              className="px-8 py-4 bg-conversion text-conversion-foreground font-headline font-semibold text-lg rounded-sm hover:bg-opacity-90 transition-all duration-300 shadow-lg hover:shadow-xl text-center group">

              <span className="inline-block transition-transform duration-300 group-hover:scale-105">
                Richiedi una Demo
              </span>
            </Link>
            <Link
              href="/menu"
              className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-headline font-semibold text-lg rounded-sm hover:bg-white/20 transition-all duration-300 border-2 border-white/30 text-center">

              Esplora Esempio Menu
            </Link>
          </div>

          {/* Real-time Booking Activity */}
          {isHydrated &&
          <div className="mt-8 flex items-center gap-2 text-sm text-white/70">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
              <span>Esempio di indicatore di attività in tempo reale</span>
            </div>
          }
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-3 z-10">
        {heroSlides.map((_, index) =>
        <button
          key={index}
          onClick={() => handleSlideChange(index)}
          className={`w-3 h-3 rounded-full transition-all duration-300 ${
          currentSlide === index ?
          'bg-primary w-8' : 'bg-white/50 hover:bg-white/70'}`
          }
          aria-label={`Go to slide ${index + 1}`} />

        )}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 right-8 hidden lg:block">
        <div className="flex flex-col items-center gap-2 text-white/70">
          <span className="text-sm font-body">Scorri</span>
          <div className="w-px h-12 bg-white/30 relative overflow-hidden">
            <div className="absolute inset-0 bg-white/70 animate-scroll" />
          </div>
        </div>
      </div>
    </section>);

};

export default HeroSection;