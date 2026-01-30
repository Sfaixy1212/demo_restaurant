'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface TimelineEvent {
  id: number;
  year: string;
  title: string;
  description: string;
  milestone: string;
}

const TimelineSection = () => {
  const [expandedId, setExpandedId] = useState<number | null>(1);

  const timelineEvents: TimelineEvent[] = [
    {
      id: 1,
      year: "1952",
      title: "L'Inizio del Sogno",
      description: "Nonna Maria apre una piccola panetteria nel cuore di Bari Vecchia, dove ogni mattina sforna pane fresco seguendo le ricette della sua famiglia. Il profumo del pane appena cotto attira i vicini e diventa presto un punto di riferimento del quartiere.",
      milestone: "Prima Panetteria Aperta"
    },
    {
      id: 2,
      year: "1978",
      title: "La Trasformazione",
      description: "Antonio, figlio di Maria, trasforma la panetteria in una trattoria familiare. Mantiene la tradizione del pane fatto in casa e aggiunge i piatti tipici pugliesi che sua madre preparava per la famiglia. Il locale diventa famoso per l'autenticità e il calore dell'accoglienza.",
      milestone: "Nascita della Trattoria"
    },
    {
      id: 3,
      year: "1995",
      title: "Riconoscimento Nazionale",
      description: "Il ristorante riceve la prima stella dalla Guida Michelin per la cucina tradizionale pugliese. Antonio viene riconosciuto come custode delle antiche ricette e ambasciatore della cucina barese. Iniziano le collaborazioni con produttori locali per garantire ingredienti di altissima qualità.",
      milestone: "Prima Stella Michelin"
    },
    {
      id: 4,
      year: "2005",
      title: "Nuova Generazione",
      description: "Sofia entra in cucina portando innovazione e freschezza. Introduce tecniche moderne mantenendo intatta l'anima tradizionale. Nasce il laboratorio di pasta fresca dove ogni giorno vengono preparate orecchiette, cavatelli e altre specialità pugliesi a mano.",
      milestone: "Laboratorio Pasta Fresca"
    },
    {
      id: 5,
      year: "2015",
      title: "Espansione e Tradizione",
      description: "Il ristorante si espande con una nuova sala che può ospitare eventi privati e corsi di cucina. Viene inaugurata la cantina dei vini con oltre 300 etichette pugliesi. Inizia il programma di visite guidate ai fornitori locali per far conoscere la filiera produttiva.",
      milestone: "Cantina Vini e Sala Eventi"
    },
    {
      id: 6,
      year: "2020",
      title: "Resilienza e Innovazione",
      description: "Durante la pandemia, il ristorante si reinventa offrendo kit per cucinare a casa e corsi di cucina online. Nasce il progetto 'Adotta un Produttore' per sostenere i fornitori locali. La comunità risponde con affetto, dimostrando quanto Il Pane e le Rose sia parte del tessuto sociale di Bari.",
      milestone: "Progetto Solidarietà Locale"
    },
    {
      id: 7,
      year: "2026",
      title: "Presente e Futuro",
      description: "Oggi Il Pane e le Rose è un punto di riferimento per la cucina pugliese autentica. Tre generazioni lavorano insieme ogni giorno, mantenendo vive le tradizioni di Nonna Maria mentre guardano al futuro con progetti di sostenibilità e formazione per giovani chef.",
      milestone: "Tre Generazioni in Cucina"
    }
  ];

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-accent text-4xl md:text-5xl text-primary mb-4">
            Il Nostro Viaggio
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
            Oltre 70 anni di storia, passione e dedizione alla cucina pugliese autentica
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary/20 transform md:-translate-x-1/2" />

            {/* Timeline Events */}
            <div className="space-y-12">
              {timelineEvents.map((event, index) => (
                <div
                  key={event.id}
                  className={`relative flex flex-col md:flex-row ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  } gap-8 items-start md:items-center`}
                >
                  {/* Year Badge */}
                  <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 -translate-y-1 md:translate-y-0">
                    <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center shadow-lg border-4 border-background">
                      <span className="font-headline text-white text-sm font-bold">
                        {event.year}
                      </span>
                    </div>
                  </div>

                  {/* Content Card */}
                  <div className={`w-full md:w-[calc(50%-4rem)] ml-24 md:ml-0 ${
                    index % 2 === 0 ? 'md:text-right md:pr-16' : 'md:pl-16'
                  }`}>
                    <div className="bg-background rounded-lg p-6 shadow-card hover:shadow-lg transition-shadow duration-300">
                      <div className="flex items-start justify-between mb-3">
                        <div className={index % 2 === 0 ? 'md:order-2' : ''}>
                          <h3 className="font-headline text-2xl text-foreground mb-1">
                            {event.title}
                          </h3>
                          <p className="font-body text-sm text-accent font-semibold">
                            {event.milestone}
                          </p>
                        </div>
                        <button
                          onClick={() => toggleExpand(event.id)}
                          className={`p-2 rounded-full hover:bg-muted transition-colors ${
                            index % 2 === 0 ? 'md:order-1' : ''
                          }`}
                          aria-label={expandedId === event.id ? 'Collapse' : 'Expand'}
                        >
                          <Icon
                            name={expandedId === event.id ? 'ChevronUpIcon' : 'ChevronDownIcon'}
                            size={20}
                            variant="outline"
                          />
                        </button>
                      </div>

                      {expandedId === event.id && (
                        <p className="font-body text-base text-foreground/80 leading-relaxed mt-4">
                          {event.description}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;