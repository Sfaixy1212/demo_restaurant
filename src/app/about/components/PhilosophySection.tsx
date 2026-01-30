import Icon from '@/components/ui/AppIcon';

interface PhilosophyPillar {
  id: number;
  icon: string;
  title: string;
  description: string;
}

const PhilosophySection = () => {
  const philosophyPillars: PhilosophyPillar[] = [
    {
      id: 1,
      icon: "HeartIcon",
      title: "Amore per la Tradizione",
      description: "Ogni ricetta è un tesoro tramandato di generazione in generazione. Rispettiamo le tecniche antiche e gli ingredienti autentici che rendono unica la cucina pugliese."
    },
    {
      id: 2,
      icon: "UserGroupIcon",
      title: "Famiglia e Comunità",
      description: "Il nostro ristorante è una famiglia allargata. Ogni ospite è accolto come un membro della famiglia, e ogni fornitore è un partner nella nostra missione di eccellenza."
    },
    {
      id: 3,
      icon: "SparklesIcon",
      title: "Qualità Senza Compromessi",
      description: "Selezioniamo personalmente ogni ingrediente, lavorando solo con produttori locali che condividono i nostri valori di qualità, sostenibilità e rispetto per la terra."
    },
    {
      id: 4,
      icon: "GlobeEuropeAfricaIcon",
      title: "Sostenibilità e Territorio",
      description: "Crediamo in una cucina che rispetta l'ambiente e valorizza il territorio. Utilizziamo prodotti a km zero e seguiamo la stagionalità per ridurre l'impatto ambientale."
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-accent text-4xl md:text-5xl text-primary mb-4">
            La Nostra Filosofia
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-3xl mx-auto">
            Quattro pilastri che guidano ogni nostra scelta, dalla selezione degli ingredienti alla preparazione dei piatti, fino all'accoglienza dei nostri ospiti
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {philosophyPillars.map((pillar) => (
            <div
              key={pillar.id}
              className="bg-card rounded-lg p-8 shadow-card hover:shadow-lg transition-all duration-300 group"
            >
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                    <Icon
                      name={pillar.icon as any}
                      size={32}
                      variant="solid"
                      className="text-primary"
                    />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-headline text-2xl text-foreground mb-3">
                    {pillar.title}
                  </h3>
                  <p className="font-body text-base text-foreground/80 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 max-w-3xl mx-auto text-center">
          <blockquote className="relative">
            <div className="absolute -top-4 -left-4 text-6xl text-primary/20 font-accent">
              &ldquo;
            </div>
            <p className="font-headline text-2xl md:text-3xl text-foreground italic leading-relaxed px-8">
              Il cibo è amore reso visibile. Ogni piatto che serviamo porta con sé la storia della nostra famiglia e l'anima della Puglia.
            </p>
            <div className="absolute -bottom-4 -right-4 text-6xl text-primary/20 font-accent">
              &rdquo;
            </div>
          </blockquote>
          <p className="font-body text-lg text-muted-foreground mt-8">
            — Nonna Maria Rossi, Fondatrice
          </p>
        </div>
      </div>
    </section>
  );
};

export default PhilosophySection;