import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import MenuHero from './components/MenuHero';
import MenuInteractive from './components/MenuInteractive';
import WineSection from './components/WineSection';

export const metadata: Metadata = {
  title: 'Esempio Menu - Demo Ristorante Tradizionale',
  description: 'Esempio di menu interattivo per ristoranti. Layout dimostrativo che mostra come presentare piatti tradizionali, vini e specialità regionali in modo professionale e accattivante.',
};

export default function MenuPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      
      <div className="pt-20">
        <MenuHero />
        <MenuInteractive />
        <WineSection />
        
        {/* Call to Action */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-headline text-3xl md:text-4xl mb-4">
              Interessato a una Soluzione Simile?
            </h2>
            <p className="font-body text-lg mb-8 max-w-2xl mx-auto opacity-90">
              Questo è un esempio di come presentare il menu del tuo ristorante online
            </p>
            <a
              href="/reservations"
              className="inline-block px-8 py-4 bg-conversion text-conversion-foreground font-headline font-semibold rounded-md hover:bg-opacity-90 transition-all duration-300 shadow-subtle hover:shadow-md"
            >
              Richiedi Informazioni
            </a>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-card border-t border-border py-8">
          <div className="container mx-auto px-4 text-center">
            <p className="font-body text-sm text-muted-foreground">
              © {new Date().getFullYear()} Ristorante Tradizione Pugliese – Demo. Sito dimostrativo.
            </p>
            <p className="font-body text-xs text-muted-foreground mt-2">
              Esempio di Layout per Ristoranti Tradizionali
            </p>
          </div>
        </footer>
      </div>
    </main>
  );
}