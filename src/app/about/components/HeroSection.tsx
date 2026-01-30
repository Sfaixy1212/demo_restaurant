import AppImage from '@/components/ui/AppImage';

interface HeroSectionProps {
  className?: string;
}

const HeroSection = ({ className = '' }: HeroSectionProps) => {
  return (
    <section className={`relative h-[60vh] min-h-[500px] overflow-hidden ${className}`}>
      <div className="absolute inset-0">
        <AppImage
          src="https://images.unsplash.com/photo-1693744192787-79a8feee3eb8"
          alt="Rustic Italian restaurant interior with warm lighting, wooden tables, and traditional terracotta walls showcasing authentic Apulian ambiance"
          fill
          className="object-cover"
          priority />

        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>
      
      <div className="relative h-full container mx-auto px-4 flex items-center justify-center">
        <div className="text-center max-w-3xl">
          <h1 className="font-accent text-5xl md:text-6xl lg:text-7xl text-white mb-6">
            Esempio Sezione "Chi Siamo"
          </h1>
          <p className="font-body text-xl md:text-2xl text-warm-ivory/90 leading-relaxed">
            Layout dimostrativo per raccontare la storia e i valori di un ristorante tradizionale
          </p>
        </div>
      </div>
    </section>);

};

export default HeroSection;