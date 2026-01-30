'use client';

import { useState, useEffect } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface Wine {
  id: number;
  name: string;
  type: string;
  region: string;
  description: string;
  descriptionEn: string;
  priceGlass?: number;
  priceBottle: number;
  image: string;
  alt: string;
  pairings: string[];
}

interface WineSectionProps {
  className?: string;
}

const WineSection = ({ className = '' }: WineSectionProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [selectedType, setSelectedType] = useState('all');

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const wines: Wine[] = [
  {
    id: 1,
    name: "Primitivo di Manduria",
    type: "red",
    region: "Puglia, Italia",
    description: "Vino rosso corposo con note di frutti rossi maturi e spezie",
    descriptionEn: "Full-bodied red wine with notes of ripe red fruits and spices",
    priceGlass: 8,
    priceBottle: 32,
    image: "https://images.unsplash.com/photo-1726066464074-3a603cda5e32",
    alt: "Bottle of Primitivo di Manduria red wine with dark ruby color on rustic wooden table",
    pairings: ["Secondi di Carne", "Formaggi Stagionati"]
  },
  {
    id: 2,
    name: "Fiano di Avellino",
    type: "white",
    region: "Campania, Italia",
    description: "Vino bianco elegante con aromi di fiori bianchi e miele",
    descriptionEn: "Elegant white wine with aromas of white flowers and honey",
    priceGlass: 7,
    priceBottle: 28,
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1479c9065-1767663906327.png",
    alt: "Bottle of Fiano di Avellino white wine with golden color next to wine glass on marble surface",
    pairings: ["Antipasti di Mare", "Primi di Pesce"]
  },
  {
    id: 3,
    name: "Negroamaro Rosato",
    type: "rose",
    region: "Salento, Puglia",
    description: "Rosato fresco con sentori di fragola e agrumi",
    descriptionEn: "Fresh rosé with hints of strawberry and citrus",
    priceGlass: 6,
    priceBottle: 24,
    image: "https://images.unsplash.com/photo-1725699376279-d9cba9ba848c",
    alt: "Bottle of Negroamaro Rosato pink wine with coral color in elegant glass on white tablecloth",
    pairings: ["Antipasti", "Insalate"]
  },
  {
    id: 4,
    name: "Aglianico del Vulture",
    type: "red",
    region: "Basilicata, Italia",
    description: "Vino rosso strutturato con tannini eleganti e lunga persistenza",
    descriptionEn: "Structured red wine with elegant tannins and long finish",
    priceBottle: 45,
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1eebe53c8-1768295114822.png",
    alt: "Premium bottle of Aglianico del Vulture red wine with deep garnet color on dark wooden background",
    pairings: ["Secondi di Carne", "Selvaggina"]
  },
  {
    id: 5,
    name: "Greco di Tufo",
    type: "white",
    region: "Campania, Italia",
    description: "Vino bianco minerale con note di pesca e mandorla",
    descriptionEn: "Mineral white wine with notes of peach and almond",
    priceGlass: 7.5,
    priceBottle: 30,
    image: "https://images.unsplash.com/photo-1726760253209-31ba52611e79",
    alt: "Bottle of Greco di Tufo white wine with pale yellow color beside crystal wine glass",
    pairings: ["Primi di Pesce", "Formaggi Freschi"]
  },
  {
    id: 6,
    name: "Moscato di Trani",
    type: "dessert",
    region: "Puglia, Italia",
    description: "Vino dolce aromatico perfetto per i dessert",
    descriptionEn: "Aromatic sweet wine perfect for desserts",
    priceGlass: 9,
    priceBottle: 36,
    image: "https://images.unsplash.com/photo-1533240849401-30652219e505",
    alt: "Bottle of Moscato di Trani dessert wine with amber color next to small dessert glass",
    pairings: ["Dolci", "Formaggi Erborinati"]
  }];


  const wineTypes = [
  { id: 'all', label: 'Tutti i Vini', labelEn: 'All Wines' },
  { id: 'red', label: 'Rossi', labelEn: 'Red' },
  { id: 'white', label: 'Bianchi', labelEn: 'White' },
  { id: 'rose', label: 'Rosati', labelEn: 'Rosé' },
  { id: 'dessert', label: 'Dolci', labelEn: 'Dessert' }];


  const filteredWines = selectedType === 'all' ?
  wines :
  wines.filter((wine) => wine.type === selectedType);

  if (!isHydrated) {
    return (
      <section className={`py-16 bg-muted/30 ${className}`}>
        <div className="container mx-auto px-4">
          <div className="h-12 bg-muted animate-pulse rounded mb-8" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) =>
            <div key={i} className="h-96 bg-muted animate-pulse rounded-lg" />
            )}
          </div>
        </div>
      </section>);

  }

  return (
    <section className={`py-16 bg-muted/30 ${className}`}>
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl text-foreground mb-4">
            La Nostra Carta Vini
          </h2>
          <p className="font-body text-muted-foreground max-w-2xl mx-auto">
            Una selezione curata di vini regionali che celebrano il terroir del Sud Italia
          </p>
          <p className="font-body text-sm text-muted-foreground italic mt-2">
            A curated selection of regional wines celebrating Southern Italian terroir
          </p>
        </div>

        {/* Wine Type Filters */}
        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {wineTypes.map((type) =>
          <button
            key={type.id}
            onClick={() => setSelectedType(type.id)}
            className={`px-6 py-3 rounded-md font-headline transition-all duration-300 ${
            selectedType === type.id ?
            'bg-accent text-accent-foreground shadow-subtle' :
            'bg-card text-muted-foreground hover:bg-card/80'}`
            }>

              <span className="block">{type.label}</span>
              <span className="block text-xs opacity-75">{type.labelEn}</span>
            </button>
          )}
        </div>

        {/* Wine Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredWines.map((wine) =>
          <div
            key={wine.id}
            className="bg-card rounded-lg shadow-card overflow-hidden hover:shadow-md transition-shadow duration-300">

              <div className="relative h-64 overflow-hidden">
                <AppImage
                src={wine.image}
                alt={wine.alt}
                fill
                className="object-cover" />

              </div>
              
              <div className="p-6">
                <h3 className="font-headline text-xl text-foreground mb-2">
                  {wine.name}
                </h3>
                
                <div className="flex items-center gap-2 mb-3">
                  <Icon name="MapPinIcon" size={16} variant="outline" className="text-secondary" />
                  <span className="font-body text-sm text-muted-foreground">{wine.region}</span>
                </div>

                <p className="font-body text-sm text-foreground mb-2">
                  {wine.description}
                </p>
                <p className="font-body text-xs text-muted-foreground italic mb-4">
                  {wine.descriptionEn}
                </p>

                {/* Pairings */}
                <div className="mb-4">
                  <h4 className="font-headline text-sm text-foreground mb-2 flex items-center gap-2">
                    <Icon name="SparklesIcon" size={14} variant="outline" />
                    Abbinamenti
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {wine.pairings.map((pairing, index) =>
                  <span
                    key={index}
                    className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full font-body">

                        {pairing}
                      </span>
                  )}
                  </div>
                </div>

                {/* Pricing */}
                <div className="flex justify-between items-center pt-4 border-t border-border">
                  {wine.priceGlass &&
                <div>
                      <p className="font-body text-xs text-muted-foreground">Calice</p>
                      <p className="font-headline text-lg text-primary">€{wine.priceGlass.toFixed(2)}</p>
                    </div>
                }
                  <div className={wine.priceGlass ? '' : 'ml-auto'}>
                    <p className="font-body text-xs text-muted-foreground">Bottiglia</p>
                    <p className="font-headline text-lg text-primary">€{wine.priceBottle.toFixed(2)}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sommelier Note */}
        <div className="mt-12 bg-card rounded-lg p-8 shadow-card max-w-3xl mx-auto">
          <div className="flex items-start gap-4">
            <Icon name="ChatBubbleLeftEllipsisIcon" size={32} variant="outline" className="text-accent flex-shrink-0" />
            <div>
              <h3 className="font-headline text-xl text-foreground mb-3">
                Nota del Sommelier
              </h3>
              <p className="font-body text-sm text-foreground mb-2">
                La nostra carta vini celebra la ricchezza enologica del Sud Italia, con particolare attenzione ai vitigni autoctoni pugliesi. Ogni vino è selezionato per esaltare i sapori della nostra cucina tradizionale.
              </p>
              <p className="font-body text-xs text-muted-foreground italic">
                Our wine list celebrates the oenological richness of Southern Italy, with special attention to native Apulian grape varieties. Each wine is selected to enhance the flavors of our traditional cuisine.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default WineSection;