import AppImage from '@/components/ui/AppImage';

interface MenuHeroProps {
  className?: string;
}

const MenuHero = ({ className = '' }: MenuHeroProps) => {
  return (
    <section className={`relative h-[400px] lg:h-[500px] overflow-hidden ${className}`}>
      <div className="absolute inset-0">
        <AppImage
          src="https://img.rocket.new/generatedImages/rocket_gen_img_169c27568-1767530160231.png"
          alt="Rustic Italian restaurant table with fresh pasta, wine glasses, and traditional Apulian bread on wooden surface"
          fill
          className="object-cover"
          priority />

        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>
      
      <div className="relative container mx-auto px-4 h-full flex flex-col justify-center items-center text-center">
        <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl text-white mb-4">
          Esempio Menu Dimostrativo
        </h1>
        <p className="font-body text-lg md:text-xl text-white/90 max-w-2xl">
          Layout per presentare i piatti della tradizione culinaria
        </p>
        <p className="font-body text-sm md:text-base text-white/80 mt-2">
          Demo Layout for Traditional Restaurant Menu
        </p>
      </div>
    </section>);

};

export default MenuHero;