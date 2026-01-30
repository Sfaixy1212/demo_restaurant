import Icon from '@/components/ui/AppIcon';

interface LocationSectionProps {
  className?: string;
}

const LocationSection = ({ className = '' }: LocationSectionProps) => {
  return (
    <section className={`py-20 bg-card ${className}`}>
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Map */}
          <div className="relative h-[500px] rounded-lg overflow-hidden shadow-card">
            <iframe
              width="100%"
              height="100%"
              loading="lazy"
              title="Il Pane e le Rose Location"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=41.1171,16.8719&z=14&output=embed"
              className="border-0"
            />
          </div>

          {/* Contact Info */}
          <div>
            <div className="mb-6">
              <span className="text-primary font-headline text-lg">Dove Trovarci</span>
              <h2 className="font-accent text-4xl md:text-5xl text-foreground mt-2 mb-4">
                Vieni a Trovarci
              </h2>
              <div className="w-20 h-1 bg-primary" />
            </div>

            <div className="space-y-6">
              {/* Address */}
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Icon name="MapPinIcon" size={24} variant="outline" className="text-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="font-headline text-lg text-foreground mb-1">Indirizzo</h3>
                  <p className="text-muted-foreground font-body">
                    Via Giuseppe Garibaldi, 45<br />
                    70122 Bari, Puglia<br />
                    Italia
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center">
                    <Icon name="PhoneIcon" size={24} variant="outline" className="text-secondary" />
                  </div>
                </div>
                <div>
                  <h3 className="font-headline text-lg text-foreground mb-1">Telefono</h3>
                  <a
                    href="tel:+390805241234"
                    className="text-muted-foreground font-body hover:text-primary transition-colors duration-300"
                  >
                    +39 080 524 1234
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                    <Icon name="EnvelopeIcon" size={24} variant="outline" className="text-accent" />
                  </div>
                </div>
                <div>
                  <h3 className="font-headline text-lg text-foreground mb-1">Email</h3>
                  <a
                    href="mailto:info@ilpaneerlerose.it"
                    className="text-muted-foreground font-body hover:text-primary transition-colors duration-300"
                  >
                    info@ilpaneerlerose.it
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-conversion/10 rounded-full flex items-center justify-center">
                    <Icon name="ClockIcon" size={24} variant="outline" className="text-conversion" />
                  </div>
                </div>
                <div>
                  <h3 className="font-headline text-lg text-foreground mb-2">Orari di Apertura</h3>
                  <div className="space-y-1 text-muted-foreground font-body text-sm">
                    <div className="flex justify-between gap-8">
                      <span>Martedì - Domenica:</span>
                      <span className="font-semibold">12:00 - 15:00, 19:00 - 23:00</span>
                    </div>
                    <div className="flex justify-between gap-8">
                      <span>Lunedì:</span>
                      <span className="font-semibold text-error">Chiuso</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Parking Info */}
            <div className="mt-8 p-6 bg-background rounded-lg border border-border">
              <div className="flex items-start gap-3">
                <Icon name="InformationCircleIcon" size={24} variant="outline" className="text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-headline text-base text-foreground mb-2">
                    Informazioni sul Parcheggio
                  </h4>
                  <p className="text-sm text-muted-foreground font-body leading-relaxed">
                    Parcheggio pubblico disponibile a 100 metri dal ristorante in Via Dante Alighieri. 
                    Parcheggio gratuito dopo le 20:00 nei giorni feriali.
                  </p>
                </div>
              </div>
            </div>

            {/* Directions Button */}
            <div className="mt-8">
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=41.1171,16.8719"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-headline font-semibold text-lg rounded-sm hover:bg-opacity-90 transition-all duration-300 shadow-subtle hover:shadow-md"
              >
                <Icon name="MapIcon" size={20} variant="outline" />
                Ottieni Indicazioni
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;