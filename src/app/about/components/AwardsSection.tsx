import Icon from '@/components/ui/AppIcon';

interface Award {
  id: number;
  year: string;
  title: string;
  organization: string;
  description: string;
  icon: string;
}

const AwardsSection = () => {
  const awards: Award[] = [
    {
      id: 1,
      year: "1995",
      title: "Stella Michelin",
      organization: "Guida Michelin",
      description: "Riconoscimento per l'eccellenza nella cucina tradizionale pugliese e l'autenticità delle ricette tramandate",
      icon: "StarIcon"
    },
    {
      id: 2,
      year: "2008",
      title: "Ristorante dell'Anno",
      organization: "Gambero Rosso",
      description: "Premio per la valorizzazione del territorio e l'utilizzo esclusivo di ingredienti locali di altissima qualità",
      icon: "TrophyIcon"
    },
    {
      id: 3,
      year: "2015",
      title: "Miglior Cantina Vini Pugliesi",
      organization: "Associazione Sommelier Italiani",
      description: "Riconoscimento per la selezione di oltre 300 etichette di vini autoctoni pugliesi e la promozione dell'enologia locale",
      icon: "SparklesIcon"
    },
    {
      id: 4,
      year: "2019",
      title: "Eccellenza Sostenibile",
      organization: "Slow Food Italia",
      description: "Premio per l'impegno nella sostenibilità ambientale e il supporto ai produttori locali attraverso filiera corta",
      icon: "GlobeEuropeAfricaIcon"
    },
    {
      id: 5,
      year: "2022",
      title: "Miglior Esperienza Gastronomica",
      organization: "TripAdvisor Travelers' Choice",
      description: "Riconoscimento basato sulle recensioni dei clienti per l'eccellenza del servizio e l'autenticità dell'esperienza culinaria",
      icon: "HeartIcon"
    },
    {
      id: 6,
      year: "2025",
      title: "Custode della Tradizione",
      organization: "Regione Puglia",
      description: "Premio per la preservazione e promozione delle ricette tradizionali pugliesi e la formazione di giovani chef",
      icon: "AcademicCapIcon"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-accent text-4xl md:text-5xl text-primary mb-4">
            Riconoscimenti e Premi
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
            Oltre 30 anni di riconoscimenti che celebrano la nostra dedizione all'eccellenza e alla tradizione culinaria pugliese
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {awards.map((award) => (
            <div
              key={award.id}
              className="bg-card rounded-lg p-6 shadow-card hover:shadow-lg transition-all duration-300 border-l-4 border-accent"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                    <Icon
                      name={award.icon as any}
                      size={24}
                      variant="solid"
                      className="text-accent"
                    />
                  </div>
                </div>
                <div className="flex-1">
                  <p className="font-body text-sm text-accent font-bold mb-1">
                    {award.year}
                  </p>
                  <h3 className="font-headline text-xl text-foreground mb-1">
                    {award.title}
                  </h3>
                  <p className="font-body text-sm text-secondary font-medium">
                    {award.organization}
                  </p>
                </div>
              </div>
              <p className="font-body text-sm text-foreground/80 leading-relaxed">
                {award.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AwardsSection;