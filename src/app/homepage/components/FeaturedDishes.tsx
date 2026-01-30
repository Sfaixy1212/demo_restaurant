'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface Dish {
  id: number;
  name: string;
  nameEn: string;
  description: string;
  price: string;
  image: string;
  alt: string;
  category: string;
  featured: boolean;
}

interface FeaturedDishesProps {
  className?: string;
}

const FeaturedDishes = ({ className = '' }: FeaturedDishesProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const dishes: Dish[] = [
  {
    id: 1,
    name: 'Orecchiette alle Cime di Rapa',
    nameEn: 'Orecchiette with Turnip Greens',
    description: 'Pasta tradizionale pugliese con cime di rapa, aglio, acciughe e peperoncino',
    price: '€14.50',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1e6a67749-1767556102372.png",
    alt: 'Traditional Apulian orecchiette pasta with turnip greens, garlic, and anchovies on white plate',
    category: 'primi',
    featured: true
  },
  {
    id: 2,
    name: 'Focaccia Barese',
    nameEn: 'Bari-Style Focaccia',
    description: 'Focaccia soffice con pomodorini, olive e origano, cotta nel forno a legna',
    price: '€8.00',
    image: "https://images.unsplash.com/photo-1636367989765-db1ebdae1408",
    alt: 'Golden focaccia bread topped with cherry tomatoes, olives, and oregano on wooden board',
    category: 'antipasti',
    featured: true
  },
  {
    id: 3,
    name: 'Tiramisu della Nonna',
    nameEn: "Grandmother's Tiramisu",
    description: 'Classico tiramisù fatto con savoiardi, mascarpone, caffè espresso e cacao',
    price: '€7.50',
    image: "https://images.unsplash.com/photo-1567588988863-bb7ca30a5914",
    alt: 'Classic Italian tiramisu dessert with layers of mascarpone and cocoa powder in glass dish',
    category: 'dolci',
    featured: true
  },
  {
    id: 4,
    name: 'Polpo alla Luciana',
    nameEn: 'Octopus Luciana Style',
    description: 'Polpo tenero cotto con pomodorini, olive e capperi',
    price: '€18.00',
    image: "https://images.unsplash.com/photo-1640727802706-da69ddae4849",
    alt: 'Tender octopus cooked with cherry tomatoes, olives, and capers on ceramic plate',
    category: 'secondi',
    featured: true
  }];


  const categories = [
  { id: 'all', label: 'Tutti', labelEn: 'All' },
  { id: 'antipasti', label: 'Antipasti', labelEn: 'Appetizers' },
  { id: 'primi', label: 'Primi', labelEn: 'First Courses' },
  { id: 'secondi', label: 'Secondi', labelEn: 'Main Courses' },
  { id: 'dolci', label: 'Dolci', labelEn: 'Desserts' }];


  const filteredDishes =
  activeCategory === 'all' ?
  dishes :
  dishes.filter((dish) => dish.category === activeCategory);

  return (
    <section className={`py-20 bg-card ${className}`}>
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-primary font-headline text-lg">I Nostri Piatti</span>
          <h2 className="font-accent text-4xl md:text-5xl text-foreground mt-2 mb-4">
            Specialità della Casa
          </h2>
          <p className="text-muted-foreground font-body text-lg max-w-2xl mx-auto">
            Ogni piatto è preparato con ingredienti freschi e locali, seguendo ricette tramandate 
            di generazione in generazione
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) =>
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            className={`px-6 py-3 rounded-sm font-headline transition-all duration-300 ${
            activeCategory === category.id ?
            'bg-primary text-primary-foreground shadow-subtle' :
            'bg-background text-foreground hover:bg-muted'}`
            }>

              {category.label}
              <span className="text-sm ml-2 opacity-70">({category.labelEn})</span>
            </button>
          )}
        </div>

        {/* Dishes Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredDishes.map((dish) =>
          <div
            key={dish.id}
            className="group bg-background rounded-lg overflow-hidden shadow-card hover:shadow-lg transition-all duration-300">

              <div className="relative h-64 overflow-hidden">
                <AppImage
                src={dish.image}
                alt={dish.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110" />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-sm font-headline text-sm">
                  {dish.price}
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-headline text-xl text-foreground mb-1">
                  {dish.name}
                </h3>
                <p className="text-sm text-muted-foreground font-body mb-3">
                  {dish.nameEn}
                </p>
                <p className="text-muted-foreground font-body text-sm leading-relaxed">
                  {dish.description}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 px-8 py-4 bg-secondary text-secondary-foreground font-headline font-semibold text-lg rounded-sm hover:bg-opacity-90 transition-all duration-300 shadow-subtle hover:shadow-md">

            Vedi Menu Completo
            <Icon name="ArrowRightIcon" size={20} variant="outline" />
          </Link>
        </div>
      </div>
    </section>);

};

export default FeaturedDishes;