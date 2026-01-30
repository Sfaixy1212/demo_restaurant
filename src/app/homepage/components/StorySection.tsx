import AppImage from '@/components/ui/AppImage';

interface StorySectionProps {
  className?: string;
}

const StorySection = ({ className = '' }: StorySectionProps) => {
  return (
    <section className={`py-20 bg-background ${className}`}>
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative h-[500px] rounded-lg overflow-hidden shadow-card">
            <AppImage
              src="https://images.unsplash.com/photo-1693744192787-79a8feee3eb8"
              alt="Traditional Italian restaurant interior with warm lighting, wooden tables, and rustic decor"
              fill
              className="object-cover" />

            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          </div>

          {/* Content */}
          <div>
            <div className="mb-6">
              <span className="text-primary font-headline text-lg">Esempio di Sezione Storia</span>
              <h2 className="font-accent text-4xl md:text-5xl text-foreground mt-2 mb-4">
                Come Raccontare la Tradizione
              </h2>
              <div className="w-20 h-1 bg-primary" />
            </div>

            <div className="space-y-4 text-muted-foreground font-body text-lg leading-relaxed">
              <p>
                Questo esempio mostra come un ristorante tradizionale potrebbe presentare la propria storia. 
                Un layout che valorizza l'eredità culinaria e il legame con il territorio, perfetto per 
                attività di ristorazione che vogliono comunicare autenticità.
              </p>
              <p>
                La sezione storia è fondamentale per creare connessione emotiva con i visitatori. Qui si 
                può raccontare l'origine del ristorante, i valori che lo guidano, e la passione per la 
                cucina tradizionale che caratterizza ogni piatto.
              </p>
              <p>
                Questo template dimostrativo è pensato per essere facilmente personalizzabile, mantenendo un design elegante e professionale che riflette il calore e l'ospitalità della tradizione 
                italiana.
              </p>
            </div>

            <div className="mt-8 flex items-center gap-6">
              <div className="text-center">
                <div className="text-4xl font-accent text-primary mb-1">30+</div>
                <div className="text-sm text-muted-foreground font-body">Anni (Esempio)</div>
              </div>
              <div className="w-px h-16 bg-border" />
              <div className="text-center">
                <div className="text-4xl font-accent text-primary mb-1">50+</div>
                <div className="text-sm text-muted-foreground font-body">Ricette (Esempio)</div>
              </div>
              <div className="w-px h-16 bg-border" />
              <div className="text-center">
                <div className="text-4xl font-accent text-primary mb-1">1000+</div>
                <div className="text-sm text-muted-foreground font-body">Clienti (Esempio)</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default StorySection;