'use client';

import { useState, useEffect } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface DishCardProps {
  dish: {
    id: number;
    name: string;
    nameEn: string;
    description: string;
    descriptionEn: string;
    price: number;
    category: string;
    image: string;
    alt: string;
    dietary: string[];
    ingredients: string[];
    chefNote?: string;
    chefNoteEn?: string;
    wineParings: string[];
    seasonal: boolean;
    origin: string;
  };
  className?: string;
}

const DishCard = ({ dish, className = '' }: DishCardProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const dietaryIcons: Record<string, string> = {
    vegetarian: 'LeafIcon',
    vegan: 'SparklesIcon',
    'gluten-free': 'ShieldCheckIcon'
  };

  const toggleDetails = () => {
    setShowDetails(!showDetails);
  };

  if (!isHydrated) {
    return (
      <div className={`bg-card rounded-lg shadow-card overflow-hidden ${className}`}>
        <div className="h-64 bg-muted animate-pulse" />
        <div className="p-6 space-y-3">
          <div className="h-6 bg-muted animate-pulse rounded" />
          <div className="h-4 bg-muted animate-pulse rounded w-3/4" />
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-card rounded-lg shadow-card overflow-hidden hover:shadow-md transition-shadow duration-300 ${className}`}>
      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        <AppImage
          src={dish.image}
          alt={dish.alt}
          fill
          className="object-cover transition-transform duration-500 hover:scale-105"
        />
        {dish.seasonal && (
          <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-headline font-semibold">
            Stagionale
          </div>
        )}
        <div className="absolute top-4 left-4 flex gap-2">
          {dish.dietary.map((diet) => (
            <div
              key={diet}
              className="bg-secondary text-secondary-foreground p-2 rounded-full shadow-subtle"
              title={diet}
            >
              <Icon name={dietaryIcons[diet] as any} size={16} variant="solid" />
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <div className="flex-1">
            <h3 className="font-headline text-xl text-foreground mb-1">
              {dish.name}
            </h3>
            <p className="font-body text-sm text-muted-foreground italic">
              {dish.nameEn}
            </p>
          </div>
          <div className="text-right">
            <p className="font-headline text-2xl text-primary">
              €{dish.price.toFixed(2)}
            </p>
          </div>
        </div>

        <p className="font-body text-sm text-foreground mb-2 line-clamp-2">
          {dish.description}
        </p>
        <p className="font-body text-xs text-muted-foreground italic mb-4 line-clamp-2">
          {dish.descriptionEn}
        </p>

        {/* Origin Badge */}
        <div className="flex items-center gap-2 mb-4">
          <Icon name="MapPinIcon" size={16} variant="outline" className="text-secondary" />
          <span className="font-body text-xs text-muted-foreground">{dish.origin}</span>
        </div>

        {/* Expand Details Button */}
        <button
          onClick={toggleDetails}
          className="w-full flex items-center justify-center gap-2 py-2 text-sm font-body text-primary hover:text-primary/80 transition-colors"
        >
          <span>{showDetails ? 'Nascondi dettagli' : 'Mostra dettagli'}</span>
          <Icon
            name={showDetails ? 'ChevronUpIcon' : 'ChevronDownIcon'}
            size={16}
            variant="outline"
          />
        </button>

        {/* Expanded Details */}
        {showDetails && (
          <div className="mt-4 pt-4 border-t border-border space-y-4">
            {/* Ingredients */}
            <div>
              <h4 className="font-headline text-sm text-foreground mb-2 flex items-center gap-2">
                <Icon name="BeakerIcon" size={16} variant="outline" />
                Ingredienti / Ingredients
              </h4>
              <p className="font-body text-xs text-muted-foreground">
                {dish.ingredients.join(', ')}
              </p>
            </div>

            {/* Chef's Note */}
            {dish.chefNote && (
              <div className="bg-muted/50 p-3 rounded-md">
                <h4 className="font-headline text-sm text-foreground mb-2 flex items-center gap-2">
                  <Icon name="ChatBubbleLeftIcon" size={16} variant="outline" />
                  Nota dello Chef
                </h4>
                <p className="font-body text-xs text-foreground mb-1">
                  {dish.chefNote}
                </p>
                <p className="font-body text-xs text-muted-foreground italic">
                  {dish.chefNoteEn}
                </p>
              </div>
            )}

            {/* Wine Pairings */}
            {dish.wineParings.length > 0 && (
              <div>
                <h4 className="font-headline text-sm text-foreground mb-2 flex items-center gap-2">
                  <Icon name="GlobeAltIcon" size={16} variant="outline" />
                  Abbinamenti Vino / Wine Pairings
                </h4>
                <ul className="space-y-1">
                  {dish.wineParings.map((wine, index) => (
                    <li key={index} className="font-body text-xs text-muted-foreground flex items-center gap-2">
                      <span className="w-1 h-1 bg-accent rounded-full" />
                      {wine}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default DishCard;